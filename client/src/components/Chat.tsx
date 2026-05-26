import React from 'react';
import MessageList, { Message } from './MessageList';
import MessageInput from './MessageInput';
import { sendMessage } from '../services/api';

interface State {
  messages: Message[];
  threadId: string | null;
  isLoading: boolean;
}

class Chat extends React.Component<Record<string, never>, State> {
  private readonly userId: string;

  constructor(props: Record<string, never>) {
    super(props);
    this.userId = sessionStorage.getItem('library-userId') ?? `user-${crypto.randomUUID().slice(0, 8)}`;
    sessionStorage.setItem('library-userId', this.userId);

    this.state = {
      messages: [],
      threadId: sessionStorage.getItem('library-threadId'),
      isLoading: false,
    };
  }

  private handleSend = async (text: string) => {
    const userMessage: Message = {
      role: 'user',
      content: text,
      timestamp: new Date(),
    };

    this.setState((prev) => ({
      messages: [...prev.messages, userMessage],
      isLoading: true,
    }));

    try {
      const result = await sendMessage(text, this.userId, this.state.threadId ?? undefined);

      sessionStorage.setItem('library-threadId', result.threadId);

      const assistantMessage: Message = {
        role: 'assistant',
        content: result.response,
        timestamp: new Date(),
      };

      this.setState((prev) => ({
        messages: [...prev.messages, assistantMessage],
        threadId: result.threadId,
        isLoading: false,
      }));
    } catch (err) {
      const errorMessage: Message = {
        role: 'assistant',
        content: err instanceof Error ? err.message : 'Something went wrong. Please try again.',
        timestamp: new Date(),
        error: true,
      };

      this.setState((prev) => ({
        messages: [...prev.messages, errorMessage],
        isLoading: false,
      }));
    }
  };

  render() {
    const { messages, threadId, isLoading } = this.state;

    return (
      <article>
        <header>
          <figure aria-hidden="true">📚</figure>
          <hgroup>
            <h1>Library Assistant</h1>
            <p>Browse, search, reserve and borrow books</p>
          </hgroup>
        </header>

        <MessageList messages={messages} isLoading={isLoading} />

        <footer>
          <MessageInput onSend={this.handleSend} isLoading={isLoading} />
          {threadId && (
            <small>Session: {threadId}</small>
          )}
        </footer>
      </article>
    );
  }
}

export default Chat;
