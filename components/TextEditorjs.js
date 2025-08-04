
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
