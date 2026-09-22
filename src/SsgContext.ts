import { Logger } from "./Logger.js"
import { FileContents } from "@javarome/fileutil"

export interface SsgContext<V = any> extends Logger {
  /**
   * Context identifier. Used in the logs.
   *
   * @see push() to create a sub-context with a different name.
   */
  name: string

  /**
   * Logger.
   */
  logger: Logger

  /**
   * The locale to use to format output (dates, messages, etc.).
   */
  readonly locale: string

  /**
   * The file that is being processed (a template for instance).
   */
  file: FileContents

  /**
   * The file where output will be written.
   * Use only to check initial output contents before overwriting.
   * Writing will not occur here but in the file field.
   */
  outputFile: FileContents | undefined

  getVar(varName: string): string | undefined

  setVar(varName: string, value: any): void

  clone(): SsgContext<V>

  /**
   * Defines a new sub-context.
   *
   * @param name The name of the new sub-context.
   */
  push(name: string): SsgContext

  /**
   * Restores parent context.
   */
  pop(): SsgContext

  /**
   * Reads a file and assign it to the context's `file`.
   *
   * @abstract
   * @param filePath
   */
  read(filePath: string): FileContents

  /**
   * Creates an output file.
   *
   * @abstract
   * @param filePath The path of the file to output.
   * @param encoding The encoding to write the output with. Defaults to UTF-8, whatever the input's encoding: the
   * input was decoded when read, and its (guessed) encoding says nothing of the output's one (a pure-ASCII input,
   * guessed as latin1, would otherwise write latin1 bytes of any non-ASCII text added to it, like templates).
   */
  newOutput(filePath: string, encoding?: BufferEncoding): FileContents
}
