// @title Property has no initializer
// @note Give it a value, set it in the constructor, or say that something else fills it in.
class Player {
  name: string;
  //! 2564
  score = 0;                    // default
  team?: string;                // may be missing
  socket!: WebSocket;           // set later, on your word
}
