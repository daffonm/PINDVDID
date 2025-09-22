
import { Block, type BlockData } from './block';

export interface LinkBlockData extends BlockData {
  extraData?: {
    url?: string;
    icon?: string;
  };
}

export class LinkBlock extends Block {
  url: string;
  icon: string;

  constructor(data: Partial<LinkBlockData>) {
    super(data);  // Inherit properties from Block class
    this.type = 'link';  // Explicitly set the type to "link"
    this.category = data.category || 'Social Media'; // Explicitly set the category (default to 'Social Media')
    this.extraData.url = data.extraData?.url || '';  // URL for the link
    this.extraData.icon = data.extraData?.icon || ''; // Icon for the link

    // Also assign to top-level for easier access if needed, though extraData is the source of truth
    this.url = this.extraData.url;
    this.icon = this.extraData.icon;
  }
}
