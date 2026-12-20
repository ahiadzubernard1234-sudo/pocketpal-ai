import {Model} from '@nozbe/watermelondb';
import {field, text, relation, children} from '@nozbe/watermelondb/decorators';
import {Associations} from '@nozbe/watermelondb/Model';

export default class Strand extends Model {
  static table = 'strands';

  static associations: Associations = {
    subject: {type: 'belongs_to' as const, key: 'subject_id'},
    sub_strands: {type: 'has_many' as const, foreignKey: 'strand_id'},
  };

  @text('subject_id') subjectId!: string;
  @text('name') name!: string;
  @field('year_group') yearGroup!: number;
  @text('description') description?: string;
  @field('sort_order') sortOrder!: number;
  @field('created_at') createdAt!: number;
  @field('updated_at') updatedAt!: number;

  @relation('subjects', 'subject_id') subject: any;
  @children('sub_strands') subStrands: any;
}
