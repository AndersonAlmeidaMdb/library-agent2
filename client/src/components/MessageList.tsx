import React from 'react';
import Markdown from 'react-markdown';

export interface Message {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  error?: boolean;
}

interface Props {
  messages: Message[];
  isLoading: boolean;
}

class MessageList extends React.Component<Props> {
  private bottomRef = React.createRef<HTMLLIElement>();

  componentDidUpdate() {
    this.bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }

  render() {
    const { messages, isLoading } = this.props;

    return (
      <section>
        <ol>
          {messages.length === 0 && !isLoading && (
            <li data-empty="">
              <p>Welcome! I can help you browse the catalog, search for books, make reservations, or check out a copy.</p>
            </li>
          )}

          {messages.map((msg, i) =>
            msg.error ? (
              <li key={i} data-error="">
                <article role="alert">
                  {msg.content}
                </article>
              </li>
            ) : (
              <li key={i} data-sender={msg.role}>
                <article>
                  {msg.role === 'assistant' ? (
                    <Markdown>{msg.content}</Markdown>
                  ) : (
                    <p>{msg.content}</p>
                  )}
                  <time dateTime={msg.timestamp.toISOString()}>
                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </time>
                </article>
              </li>
            )
          )}

          {isLoading && (
            <li data-sender="assistant" data-loading="">
              <article aria-label="Assistant is thinking">
                <span aria-hidden="true">
                  <i /><i /><i />
                </span>
              </article>
            </li>
          )}

          <li ref={this.bottomRef} aria-hidden="true" />
        </ol>
      </section>
    );
  }
}

export default MessageList;
