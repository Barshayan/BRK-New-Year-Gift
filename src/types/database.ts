export interface Promise {
  id: string;
  name: string;
  promise: string;
  created_at: string;
}

export interface Message {
  id: string;
  name: string;
  message: string;
  created_at: string;
}

export interface Database {
  public: {
    Tables: {
      promises: {
        Row: Promise;
        Insert: Omit<Promise, 'id' | 'created_at'>;
      };
      messages: {
        Row: Message;
        Insert: Omit<Message, 'id' | 'created_at'>;
      };
    };
  };
}
