

export interface BlockData {
  blockID?: string;
  userID?: string;
  category?: string;
  order?: number;
  isActive?: boolean;
  type?: string;
  content?: string;
  extraData?: Record<string, any>;
  style?: Record<string, any>;
}

export class Block {
  blockID: string;
  userID: string;
  category: string;
  type: string;
  order: number;
  isActive: boolean;
  content: string;
  extraData: Record<string, any>;
  style: Record<string, any>;

  constructor(data: BlockData = {}) {
    this.blockID = data.blockID || `block-${Math.random().toString(36).substr(2, 9)}`;
    this.userID = data.userID || '';
    this.category = data.category || 'Uncategorized';
    this.type = data.type || 'generic';
    this.order = data.order || 0;
    this.isActive = data.isActive !== undefined ? data.isActive : true;
    this.content = data.content || '';
    this.extraData = data.extraData || {};
    this.style = data.style || {};
  }

  toObject(): BlockData {
    return {
      blockID: this.blockID,
      userID: this.userID,
      category: this.category,
      type: this.type,
      order: this.order,
      isActive: this.isActive,
      content: this.content,
      extraData: this.extraData,
      style: this.style,
    };
  }
}
