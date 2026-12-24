// @title abstract and implements
// @note `implements` only checks the class. It adds nothing to it.
interface Drawable { draw(): string }

abstract class Figure implements Drawable {
  abstract area(): number;
  draw() { return `■ ${this.area()}`; }
}

class Square extends Figure {
  constructor(private side: number) { super(); }
  override area() { return this.side ** 2; }
}

new Square(3).draw();
new Figure();
//! 2511
