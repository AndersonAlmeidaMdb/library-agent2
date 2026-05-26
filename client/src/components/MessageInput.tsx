import React from 'react';

interface Props {
  onSend: (message: string) => void;
  isLoading: boolean;
}

interface State {
  value: string;
}

class MessageInput extends React.Component<Props, State> {
  state: State = { value: '' };

  private inputRef = React.createRef<HTMLInputElement>();

  componentDidUpdate(prevProps: Props) {
    if (prevProps.isLoading && !this.props.isLoading) {
      this.inputRef.current?.focus();
    }
  }

  private handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = this.state.value.trim();
    if (!text || this.props.isLoading) return;
    this.props.onSend(text);
    this.setState({ value: '' });
  };

  private handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      const text = this.state.value.trim();
      if (!text || this.props.isLoading) return;
      this.props.onSend(text);
      this.setState({ value: '' });
    }
  };

  render() {
    const { isLoading } = this.props;
    const { value } = this.state;
    const canSend = value.trim().length > 0 && !isLoading;

    return (
      <form onSubmit={this.handleSubmit}>
        <input
          ref={this.inputRef}
          type="text"
          value={value}
          onChange={(e) => this.setState({ value: e.target.value })}
          onKeyDown={this.handleKeyDown}
          placeholder="Ask the librarian…"
          disabled={isLoading}
          autoComplete="off"
          autoFocus
        />
        <button type="submit" disabled={!canSend}>
          {isLoading ? 'Thinking…' : 'Send'}
        </button>
      </form>
    );
  }
}

export default MessageInput;
