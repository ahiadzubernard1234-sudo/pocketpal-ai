import {Model} from '@nozbe/watermelondb';
import {field, text, relation, children} from '@nozbe/watermelondb/decorators';
import {Associations} from '@nozbe/watermelondb/Model';

export default class SubStrand extends Model {
  static table = 'sub_strands';

  static associations: Associations = {
    strand: {type: 'belongs_to' as const, key: 'strand_id'},
    topics: {type: 'has_many' as const, foreignKey: 'sub_strand_id'},
  };

  @text('strand_id') strandId!: string;
  @text('name') name!: string;
  @text('description') description?: string;
  @field('sort_order') sortOrder!: number;
  @field('created_at') createdAt!: number;
  @field('updated_at') updatedAt!: number;

  @relation('strands', 'strand_id') strand: any;
  @children('topics') topics: any;
}
