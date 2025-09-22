
export interface BlockData {
  blockID?: string;
  category?: string;
  type?: string;
  extraData?: Record<string, any>;
}

export class Block {
  blockID: string;
  category: string;
  type: string;
  extraData: Record<string, any>;

  constructor(data: BlockData = {}) {
    this.blockID = data.blockID || `block-${Math.random().toString(36).substr(2, 9)}`;
    this.category = data.category || 'Uncategorized';
    this.type = data.type || 'generic';
    this.extraData = data.extraData || {};
  }
}
