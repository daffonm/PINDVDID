

export interface BlockData {
  blockID: string;
  userID: string;
  category?: string;
  order: number;
  isActive?: boolean;
  type: string;
  content: any;
  extraData?: Record<string, any>;
}

export class Block {
  blockID: string;
  userID: string;
  category: string;
  order: number;
  isActive: boolean;
  type: string;
  content: any;
  extraData: Record<string, any>;

  constructor(data: BlockData) {
    this.blockID = data.blockID;
    this.userID = data.userID;
    this.category = data.category || '';
    this.order = data.order;
    this.isActive = data.isActive ?? true;
    this.type = data.type;
    this.content = data.content;
    this.extraData = data.extraData || {};
  }
}

    