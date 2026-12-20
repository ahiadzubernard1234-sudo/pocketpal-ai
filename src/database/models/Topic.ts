import {Model} from '@nozbe/watermelondb';
import {field, text, relation, children} from '@nozbe/watermelondb/decorators';
import {Associations} from '@nozbe/watermelondb/Model';

export default class Topic extends Model {
  static table = 'topics';

  static associations: Associations = {
    sub_strand: {type: 'belongs_to' as const, key: 'sub_strand_id'},
    subject: {type: 'belongs_to' as const, key: 'subject_id'},
    questions: {type: 'has_many' as const, foreignKey: 'topic_id'},
  };

  @text('sub_strand_id') subStrandId!: string;
  @text('subject_id') subjectId!: string;
  @text('name') name!: string;
  @field('year_group') yearGroup!: number;
  @text('description') description?: string;
  @text('content') content?: string;
  @field('sort_order') sortOrder!: number;
  @field('created_at') createdAt!: number;
  @field('updated_at') updatedAt!: number;

  @relation('sub_strands', 'sub_strand_id') subStrand: any;
  @relation('subjects', 'subject_id') subject: any;
  @children('questions') questions: any;
}
