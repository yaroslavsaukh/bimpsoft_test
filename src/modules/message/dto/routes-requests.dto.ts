import { CreateTextMessageDto } from './create-text-message.dto';
import { MessageListQuery } from './message-list-querry.dto';

export interface CreateTextMessageRequest {
  Body: CreateTextMessageDto;
}

export interface MessageListRequest {
  Querystring: MessageListQuery;
}

export interface MessageContentRequest {
  Querystring: { uuid: string };
}
