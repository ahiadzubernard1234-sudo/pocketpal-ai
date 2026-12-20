import {Model} from '@nozbe/watermelondb';
import {field, text, relation} from '@nozbe/watermelondb/decorators';
import {Associations} from '@nozbe/watermelondb/Model';

export default class Choice extends Model {
  static table = 'choices';

  static associations: Associations = {
    question: {type: 'belongs_to' as const, key: 'question_id'},
  };

  @text('question_id') questionId!: string;
  @text('choice_text') choiceText!: string;
  @field('is_correct') isCorrect!: boolean;
  @field('sort_order') sortOrder!: number;
  @field('created_at') createdAt!: number;

  @relation('questions', 'question_id') question: any;
}
