// Type definitions for GlobalStorage
// Based on /Users/kiba/edu/global-storage/CLAUDE.md

declare module 'globalstorage' {
  /**
   * Main storage interface with caching, encryption support, and schema-based collections
   */
  export class Storage {
    /**
     * Check if a record exists in storage
     * @param id - Record ID to check
     */
    has(id: string): Promise<boolean>;

    /**
     * Insert a new record into storage
     * @param data - Data object to insert
     * @returns Promise resolving to the new record ID (UUID)
     */
    insert(data: object): Promise<string>;

    /**
     * Get a record by ID
     * @param id - Record ID
     * @returns Promise resolving to Record instance or null if not found
     */
    get(id: string): Promise<Record | null>;

    /**
     * Load a record by ID (alias for get)
     * @param id - Record ID
     * @returns Promise resolving to Record instance
     */
    record(id: string): Promise<Record>;

    /**
     * Delete a record from storage
     * @param id - Record ID to delete
     */
    delete(id: string): Promise<void>;

    /**
     * Close the storage instance
     */
    close(): Promise<void>;

    /**
     * Schema-based collections are dynamically added as properties
     * Example: storage.Post, storage.Author
     */
    [collectionName: string]: Collection<any> | any;
  }

  /**
   * Type-safe collection interface for domain entities (created from schema)
   */
  export class Collection<T = any> {
    /**
     * Insert a new record into this collection
     * @param data - Partial data object matching collection schema
     * @returns Promise resolving to Record instance with typed properties
     */
    insert(data: Partial<T>): Promise<Record & T>;

    /**
     * Get a record from this collection by ID
     * @param id - Record ID
     * @returns Promise resolving to typed Record or null
     */
    get(id: string): Promise<(Record & T) | null>;

    /**
     * Check if a record exists in this collection
     * @param id - Record ID
     */
    has(id: string): Promise<boolean>;

    /**
     * Delete a record from this collection
     * @param id - Record ID
     */
    delete(id: string): Promise<void>;
  }

  /**
   * Active record pattern with dynamic properties, change tracking, and Reference support
   */
  export class Record {
    /**
     * Save changes to storage and blockchain
     * Writes deltas and broadcasts to sync queue
     */
    save(): Promise<void>;

    /**
     * Delete this record from storage
     */
    delete(): Promise<void>;

    /**
     * Dynamic properties based on stored data
     */
    [key: string]: any;
  }

  /**
   * Lazy-loading reference to other records (enables relational data without eager loading)
   */
  export class Reference {
    /**
     * The ID of the referenced record
     */
    id: string;

    /**
     * Load the referenced record
     * @returns Promise resolving to the referenced Record
     */
    record(): Promise<Record>;
  }

  /**
   * Blockchain implementation for tamper-proof history
   */
  export class Blockchain {
    /**
     * Write a new block to the blockchain
     * @param data - Data to store in the block
     * @returns Promise resolving to the block hash
     */
    write(data: any): Promise<string>;

    /**
     * Read a block from the blockchain
     * @param hash - Block hash
     * @returns Promise resolving to block data
     */
    read(hash: string): Promise<BlockData>;

    /**
     * Validate blockchain integrity
     * @returns Promise resolving to validation result
     */
    validate(): Promise<boolean>;
  }

  /**
   * Block data structure
   */
  export interface BlockData {
    prev: string | null;
    timestamp: number;
    data: any;
  }

  /**
   * Smart contract execution with storage access
   */
  export class SmartContract {
    /**
     * Save a contract to the blockchain
     * @param name - Contract name
     * @param chain - Blockchain instance
     * @param fn - Contract function
     * @returns Promise resolving to contract hash
     */
    static save(
      name: string,
      chain: Blockchain,
      fn: (reader: DataReader, args: any) => Promise<any>
    ): Promise<string>;

    /**
     * Load a contract from the blockchain
     * @param hash - Contract hash
     * @param context - Execution context with storage and chain
     * @returns Promise resolving to SmartContract instance
     */
    static load(
      hash: string,
      context: { storage: Storage; chain: Blockchain }
    ): Promise<SmartContract>;

    /**
     * Execute the contract
     * @param args - Arguments to pass to the contract
     * @returns Promise resolving to contract result
     */
    execute(args: any): Promise<any>;
  }

  /**
   * Read-only storage interface for contract execution
   */
  export class DataReader {
    /**
     * Get data by ID (read-only)
     * @param id - Record ID
     * @returns Promise resolving to data object
     */
    get(id: string): Promise<any>;
  }

  /**
   * CRDT operations for distributed sync
   */
  export namespace CRDT {
    /**
     * Calculate delta between two states
     * @param source - Source object
     * @param target - Target object
     * @returns Delta object representing changes
     */
    export function diff(source: any, target: any): any;

    /**
     * Apply delta to source (supports nested objects, arrays, sets)
     * @param source - Source object
     * @param delta - Delta to apply
     * @returns Merged result
     */
    export function merge(source: any, delta: any): any;

    /**
     * Apply operation history to reconstruct state
     * @param source - Initial state
     * @param history - Array of operations
     * @returns Final state
     */
    export function apply(source: any, history: any[]): any;
  }

  /**
   * Synchronization management for distributed nodes
   */
  export class SyncManager {
    /**
     * Add an uplink node (sync from)
     * @param url - Node URL
     */
    addUplink(url: string): void;

    /**
     * Add a downlink node (sync to)
     * @param url - Node URL
     */
    addDownlink(url: string): void;

    /**
     * Start synchronization
     */
    start(): Promise<void>;

    /**
     * Stop synchronization
     */
    stop(): Promise<void>;
  }

  /**
   * Schema definition for storage collections
   */
  export interface Schema {
    entities: {
      [entityName: string]: {
        [field: string]: string | SchemaField;
      };
    };
  }

  /**
   * Schema field definition
   */
  export interface SchemaField {
    type: string;
    required?: boolean;
    unique?: boolean;
    index?: boolean;
  }

  /**
   * Storage options for opening storage
   */
  export interface StorageOptions {
    /**
     * Path to storage directory (default: './gs')
     */
    path?: string;

    /**
     * Schema definition for creating typed collections
     */
    schema?: Schema;

    /**
     * Enable encryption for records
     */
    encrypt?: boolean;

    /**
     * Cache size limit
     */
    cacheSize?: number;
  }

  /**
   * Open a storage instance
   * @param options - Storage configuration options
   * @returns Promise resolving to Storage instance
   */
  export function open(options?: StorageOptions): Promise<Storage>;

  /**
   * Cryptographic key management
   */
  export namespace Keys {
    /**
     * Generate RSA key pair
     * @param path - Path to save keys
     */
    export function generate(path: string): Promise<void>;

    /**
     * Encrypt data
     * @param data - Data to encrypt
     * @param publicKey - Public key
     */
    export function encrypt(data: any, publicKey: string): string;

    /**
     * Decrypt data
     * @param encrypted - Encrypted data
     * @param privateKey - Private key
     */
    export function decrypt(encrypted: string, privateKey: string): any;
  }
}
