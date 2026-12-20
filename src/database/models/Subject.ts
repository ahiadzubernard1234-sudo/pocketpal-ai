import {Model} from '@nozbe/watermelondb';
import {field, text, children} from '@nozbe/watermelondb/decorators';
import {Associations} from '@nozbe/watermelondb/Model';

export default class Subject extends Model {
  static table = 'subjects';

  static associations: Associations = {
    strands: {type: 'has_many' as const, foreignKey: 'subject_id'},
    topics: {type: 'has_many' as const, foreignKey: 'subject_id'},
    questions: {type: 'has_many' as const, foreignKey: 'subject_id'},
  };

  @text('name') name!: string;
  @text('code') code?: string;
  @text('description') description?: string;
  @text('icon') icon?: string;
  @field('sort_order') sortOrder!: number;
  @field('created_at') createdAt!: number;
  @field('updated_at') updatedAt!: number;

  @children('strands') strands: any;
  @children('topics') topics: any;
  @children('questions') questions: any;
}
