const fs = require("fs");
const { Transform } = require("stream");

// Трансформирующий поток
class TextProcessor extends Transform {
  constructor() {
    super({ readableObjectMode: true, writableObjectMode: true });  }
  _transform(chunk, encoding, callback) {
    // Ваш код здесь
    const sortedChunk = chunk.split(/[ ,]/).sort()
    const reducedChunk = sortedChunk.reduce((acc, item, index, iterable ) => {
      if (iterable[index] !== iterable[index - 1]) {
        acc.push(1);
      } else {
        acc[acc.length - 1] += 1
      }
      return acc;
    }, [])

    return reducedChunk;
    // callback();
  }
  _flush(callback) {
    // Ваш код здесь
    // callback();
  }
}

const asd = new TextProcessor();
console.log(asd._transform('a c b b'))
