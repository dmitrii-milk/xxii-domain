// Type definitions for XXII Domain Entities
// Based on schemas from /Users/kiba/edu/xxii-schema/schemas/

/// <reference types="./globalstorage" />

import GS = require('globalstorage');

/**
 * Author entity representing a user in the system
 */
declare interface Author {
  /** Unique nickname */
  nick: string;
  /** Display name */
  name: string;
  /** Biography */
  bio: string;
  /** Icon URL or identifier */
  icon: string;
  /** Reference to photo File */
  photo: string | GS.Reference;
  /** Current status */
  status: 'online' | 'away' | 'dnd' | 'offline' | 'unknown';
  /** Creation timestamp */
  created: number;
  /** Last update timestamp */
  updated: number;
  /** User settings as JSON */
  settings: any;
  /** References to Node entities */
  nodes: Array<string | GS.Reference>;
}

/**
 * Chat entity representing a conversation/channel
 */
declare interface Chat {
  /** Unique chat name */
  name: string;
  /** Chat owner reference */
  owner: string | GS.Reference;
  /** Optional chat icon */
  icon?: string;
  /** Optional chat description */
  description?: string;
  /** Creation timestamp */
  created: number;
  /** Last activity timestamp */
  lastActivity: number;
  /** Chat members */
  members: Array<string | GS.Reference>;
  /** Chat administrators */
  admins: Array<string | GS.Reference>;
  /** Chat moderators */
  moderators: Array<string | GS.Reference>;
  /** Muted members */
  mute: Array<string | GS.Reference>;
  /** Banned members */
  ban: Array<string | GS.Reference>;
  /** Pinned messages */
  pinned: Array<string | GS.Reference>;
}

/**
 * Message entity representing a chat message
 */
declare interface Message {
  /** Chat this message belongs to */
  chat: string | GS.Reference;
  /** Message author */
  author: string | GS.Reference;
  /** Message content */
  content: string;
  /** Creation timestamp */
  created: number;
  /** Optional edit timestamp */
  edited?: number;
  /** Optional deletion timestamp */
  deleted?: number;
  /** Optional reference to replied message */
  replyTo?: string | GS.Reference;
  /** Optional reference to forwarded message */
  forwarded?: string | GS.Reference;
  /** Reactions map: emoji -> array of Author IDs */
  reactions: { [emoji: string]: Array<string | GS.Reference> };
  /** Whether message is pinned */
  pinned: boolean;
  /** Attached files */
  attachments: Array<string | GS.Reference>;
}

/**
 * Feed entity representing a content feed/blog
 */
declare interface Feed {
  /** Unique feed name */
  name: string;
  /** Feed owner */
  owner: string | GS.Reference;
  /** Optional feed icon */
  icon?: string;
  /** Optional feed description */
  description?: string;
  /** Creation timestamp */
  created: number;
  /** Feed visibility */
  visibility: 'public' | 'private' | 'unlisted';
  /** Join policy */
  joinPolicy: 'open' | 'invite' | 'request';
  /** Pinned messages */
  pinned: Array<string | GS.Reference>;
}

/**
 * Post entity representing a feed post/article
 */
declare interface Post {
  /** Post title */
  title: string;
  /** Optional subtitle */
  subtitle?: string;
  /** Post content */
  content: string;
  /** Feed this post belongs to */
  feed: string | GS.Reference;
  /** Post author */
  author: string | GS.Reference;
  /** Creation timestamp */
  created: number;
  /** Optional edit timestamp */
  edited?: number;
  /** Optional publish timestamp */
  published?: number;
  /** Optional deletion timestamp */
  deleted?: number;
  /** Post status */
  status: 'draft' | 'published' | 'archived';
  /** Reactions map: emoji -> array of Author IDs */
  reactions: { [emoji: string]: Array<string | GS.Reference> };
  /** Whether post is pinned */
  pinned: boolean;
  /** Attached files */
  attachments: Array<string | GS.Reference>;
}

/**
 * File entity representing an uploaded file
 */
declare interface File {
  /** File name */
  name: string;
  /** File owner */
  owner: string | GS.Reference;
  /** Folder containing this file */
  folder: string | GS.Reference;
  /** Optional file icon */
  icon?: string;
  /** Optional file description */
  description?: string;
  /** MIME type */
  mime: string;
  /** File size in bytes */
  size: number;
  /** SHA-256 checksum */
  checksum: string;
  /** Creation timestamp */
  created: number;
  /** Last modification timestamp */
  modified: number;
  /** File visibility */
  visibility: 'public' | 'unlisted';
}

/**
 * Type helper for Record instances with typed properties
 */
declare type AuthorRecord = GS.Record & Author;
declare type ChatRecord = GS.Record & Chat;
declare type MessageRecord = GS.Record & Message;
declare type FeedRecord = GS.Record & Feed;
declare type PostRecord = GS.Record & Post;
declare type FileRecord = GS.Record & File;