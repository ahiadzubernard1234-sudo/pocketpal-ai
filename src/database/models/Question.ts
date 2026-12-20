import {Model} from '@nozbe/watermelondb';
import {field, text, relation, children} from '@nozbe/watermelondb/decorators';
import {Associations} from '@nozbe/watermelondb/Model';

export default class Question extends Model {
  static table = 'questions';

  static associations: Associations = {
    topic: {type: 'belongs_to' as const, key: 'topic_id'},
    subject: {type: 'belongs_to' as const, key: 'subject_id'},
    choices: {type: 'has_many' as const, foreignKey: 'question_id'},
  };

  @text('topic_id') topicId!: string;
  @text('subject_id') subjectId!: string;
  @field('year_group') yearGroup!: number;
  @text('question_text') questionText!: string;
  @text('explanation') explanation?: string;
  @text('difficulty') difficulty?: string;
  @text('question_type') questionType!: string;
  @field('sort_order') sortOrder!: number;
  @field('created_at') createdAt!: number;
  @field('updated_at') updatedAt!: number;

  @relation('topics', 'topic_id') topic: any;
  @relation('subjects', 'subject_id') subject: any;
  @children('choices') choices: any;
}
