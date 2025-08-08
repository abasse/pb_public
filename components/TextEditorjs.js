
const React = window.amisRequire("react");



class EditorJSRenderer extends React.Component {
    constructor(props) {
        super(props);
        this.holder = React.createRef();
        this.editor = null;
        this.state = {
            value: props.value || props.data?.[props.name] || null
        };

    }

        async openDrawer(formschema, data) {

         const drawerParentId = 'app';
        if (!drawerParentId) {
            console.warn("Component – cannot open drawer, please configure `drawerParentId`");
            return;
        }
        const drawerParent = window.amisInstance.getComponentById(drawerParentId);


       // const schemaResponse = await fetch(`/schema.json`);
       //  const body = await schemaResponse.json();
        const drawerAction = {
            actionType: "drawer",
            drawer: {
                title: "Detailansicht",
                body: formschema,
                onEvent: {
                    confirm: {
                        actions: [
                            {
                                actionType: "custom",
                                script: (...args) => this.onDrawerConfirm(...args),
                            },
                        ],
                    },
                },
            },
        };
        drawerParent.props.onAction(null, drawerAction, data);
    }

    async onDrawerConfirm(drawer, doAction, event, action) {
        const newData = event.data;

        this.setBlockDataById( newData.id, newData);
    }


     setBlockDataById( blockId, newData) {
        const targetBlock =  this.editor.blocks.getById(blockId);

        if (targetBlock === null) {
            console.warn(`Kein Block mit ID ${blockId} gefunden.`);
            return;
        }
        this.editor.blocks.update(blockId, newData);
    }


    componentDidMount() {
        this.initEditor();
    }

    componentWillUnmount() {
        if (this.editor) {
            this.editor.destroy();
            this.editor = null;
        }
    }

    componentDidUpdate(prevProps) {
        // Load data on startup
        const prevValue = prevProps.value || prevProps.data?.[prevProps.name] || null;
        const newValue = this.props.value || this.props.data?.[this.props.name] || null;
        if (prevValue == null) {
            this.editor.isReady.then(() => {
                this.editor.render(newValue);
            });
        }
    }

    initEditor() {
        // Use global EditorJS and tools loaded via <script type="module"> in index.html

        const EditorJS = window.EditorJS;
        const Header = window.Header;
        const Paragraph = window.Paragraph;
        const List = window.EditorjsList;
        const Quote = window.Quote;


        this.editor = new EditorJS({
            holder: this.holder.current,
            data: {},
            tools: {
                header: Header,
                paragraph: {
                class: Paragraph,
                inlineToolbar: true
                },
                quote: {
                    class: Quote,
                    inlineToolbar: true
                },
                list: {
                    class: List,
                    inlineToolbar: true,
                    config: {
                        defaultStyle: 'unordered'
                    }
                },
               twoInputs: {
                    class: TwoInputsTool,
                    config: {
                        openDrawer: this.openDrawer.bind(this)
                    }
                }
            },
            placeholder: 'Write something here...',
            onReady: () => {
                console.log('Editor.js is ready!');
            },
            onChange: async () => {
                const data = await this.editor.save();
                this.setState({ value: data });
                if (this.props.onChange) {
                  this.props.onChange(data, this.props.name);
                }
            }
        });
    }

    render() {
        return (
            <div className="editorjs-wrapper" style={{ border: '1px solid #e8e9eb', borderRadius: 4, padding: 8, background: '#fff' }}>
                <div ref={this.holder} id="editorjs" />
                <div
                    className="btn btn-primary mt-2"
                    onClick={() => this.openDrawer(this.state.value)}
                >
                    Open Drawer
                </div>
            </div>
        );
    }
}

// Register the custom renderer with AMis
window.amisRequire("amis").Renderer({
    test: /(^|\/)text-editorjs/,
    type: 'text-editorjs',
    name: 'text-editorjs'
})(EditorJSRenderer);
