/** Fixed-size circular buffer for streaming chart data — O(1) push, bounded memory */
export class RingBuffer<T> {
  private buffer: T[]
  private head = 0
  private size = 0

  constructor(private readonly capacity: number) {
    this.buffer = new Array(capacity)
  }

  push(item: T): void {
    this.buffer[this.head] = item
    this.head = (this.head + 1) % this.capacity
    if (this.size < this.capacity) this.size++
  }

  toArray(): T[] {
    if (this.size === 0) return []
    const start = this.size < this.capacity ? 0 : this.head
    const result: T[] = []
    for (let i = 0; i < this.size; i++) {
      result.push(this.buffer[(start + i) % this.capacity])
    }
    return result
  }

  get length(): number {
    return this.size
  }

  clear(): void {
    this.head = 0
    this.size = 0
  }
}
