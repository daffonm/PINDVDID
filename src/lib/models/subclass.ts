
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

export interface ImageBlockData extends BlockData {
  extraData?: {
    imageUrl?: string;
    altText?: string;
    width?: string;
  };
}

export class ImageBlock extends Block {
  imageUrl: string;
  altText: string;
  width: string;

  constructor(data: Partial<ImageBlockData>) {
    super(data);  // Inherit properties from Block class
    this.type = 'image';  // Explicitly set the type to "image"
    this.category = data.category || 'Commerce'; // Explicitly set the category (default to 'Commerce')
    this.extraData.imageUrl = data.extraData?.imageUrl || '';  // URL of the image
    this.extraData.altText = data.extraData?.altText || 'Image'; // Alt text
    this.extraData.width = data.extraData?.width || '300px';   // Image width

    // Also assign to top-level for easier access if needed
    this.imageUrl = this.extraData.imageUrl;
    this.altText = this.extraData.altText;
    this.width = this.extraData.width;
  }
}
