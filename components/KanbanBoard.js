const React = window.amisRequire("react");
const Renderer = window.amisRequire("amis").Renderer;

class KanbanBoard extends React.Component {
    constructor(props) {
        super(props);
        const items = Array.isArray(props.data?.items) ? props.data.items : [];
        this.state = { items };
    }

    componentDidMount() {
        this.updateFormData(this.state.items);
    }

    componentDidUpdate(prevProps) {
        if (prevProps.data !== this.props.data) {
            const items = Array.isArray(this.props.data?.items) ? this.props.data.items : [];
            this.setState({ items });
        }
    }

    updateFormData(items) {
        if (this.props.onChange) {
            this.props.onChange(items, this.props.name);
        }
    }

    generateUUID() {
        return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
            const r = Math.random() * 16 | 0, v = c === 'x' ? r : (r & 0x3 | 0x8);
            return v.toString(16);
        });
    }

    selectTask(taskId) {
        const items = this.state.items;
        if (this.props.dispatchEvent) {
            const selectedTask = items.find(task => task.id === taskId);
            this.props.dispatchEvent('selected', { data: selectedTask });
        }
    }

    handleDragStart = (e, task) => {
        e.dataTransfer.setData('taskId', task.id);
        e.dataTransfer.effectAllowed = 'move';
    };

    handleDrop = (e, column) => {
        const taskId = e.dataTransfer.getData('taskId');
        this.moveTask(taskId, column, e);
    };

    moveTask(taskId, newStatus, nativeEvent = null) {
        const items = this.state.items.map(task =>
            task.id === taskId ? { ...task, status: newStatus } : task
        );
        this.setState({ items }, () => {
            this.updateFormData(items);
            if (this.props.dispatchEvent) {
                const movedTask = items.find(task => task.id === taskId);
                this.props.dispatchEvent('moved', { data: movedTask });
            }
        });
    }

    render() {
        const { items } = this.state;
        const statusField = this.props.statusField || 'status';
        const statusOptions = this.props.statusOptions || [
            { label: 'Todo', value: 'todo' },
            { label: 'Doing', value: 'doing' },
            { label: 'Done', value: 'done' }
        ];
        const taskSchema = this.props.taskSchema || null;

        console.log('Rendering KanbanBoard with taskSchema:', taskSchema);

        const columns = {};
        statusOptions.forEach(opt => { columns[opt.value] = []; });
        items.forEach(task => {
            const col = task[statusField] || statusOptions[0].value;
            if (!columns[col]) columns[col] = [];
            columns[col].push(task);
        });

        return (
            <div>
                <div className="bg-white w-full grid gap-3 grid-cols-3">
                    {statusOptions.map((option) => (
                        <div
                            key={option.value}
                            className="bg-light rounded-md pl-3 pr-3"
                            onDragOver={e => e.preventDefault()}
                            onDrop={e => this.handleDrop(e, option.value)}
                        >
                            <h3 className="font-bold ml-2">
                                {option.icon && <i className={option.icon + ' mr-2'}></i>}
                                {option.label}
                            </h3>
                            {columns[option.value].map(task => (
                                <div
                                    key={task.id}
                                    draggable
                                    onDragStart={e => this.handleDragStart(e, task)}
                                    onClick={() => this.selectTask(task.id)}
                                >
                                    {
                                        taskSchema
                                            ? window.amisRequire('amis').render(taskSchema, { data: task })
                                            : (
                                                <>
                                                    <p className="font-bold">{task.name || task.title || task.id}</p>
                                                </>
                                            )
                                    }
                                </div>
                            ))}
                        </div>
                    ))}
                </div>
            </div>
        );
    }
}

// Register the custom renderer with AMis
window.amisRequire("amis").Renderer({
    test: /(^|\/)kanban-board/,
    type: 'kanban-board',
})(KanbanBoard);
