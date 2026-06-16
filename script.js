const cards = [
  {
    front: 'What keyword starts a function definition in Python?',
    back: 'The keyword `def` is used to define a function in Python.',
  },
  {
    front: 'How do you create a list with the values 1, 2, and 3?',
    back: 'Use square brackets: `my_list = [1, 2, 3]`.',
  },
  {
    front: 'What symbol is used for comments in Python?',
    back: 'A hash sign `#` begins a comment in Python code.',
  },
  {
    front: 'How do you test equality between two values?',
    back: 'Use the `==` operator to compare two values for equality.',
  },
  {
    front: 'What is the output of `print(2 + 3 * 4)`?',
    back: 'The output is `14` because multiplication happens before addition.',
  },
  {
    front: 'How do you start a conditional branch in Python?',
    back: 'Use the `if` statement: `if condition:`.',
  },
  {
    front: 'How do you import the `math` module?',
    back: 'Write `import math` at the top of your Python file.',
  },
  {
    front: 'What built-in type stores text?',
    back: 'The `str` type stores text strings in Python.',
  },
  {
    front: 'How do you add an item to a list?',
    back: 'Call `append`, for example `my_list.append(4)`.',
  },
  {
    front: 'What is a tuple?',
    back: 'A tuple is an immutable ordered collection, written with parentheses.',
  },
];

function CardHeader({ count }) {
  return (
    <div className="hero-copy">
      <h2>Learn Python with Flashcards</h2>
      <h4>Practice Python concepts one card at a time and improve your coding recall.</h4>
      <div className="card-meta">
        <div className="meta-item">
          <span className="meta-label">Total cards</span>
          <span className="meta-value">{count}</span>
        </div>
      </div>
    </div>
  );
}

function Flashcard({ front, back, flipped, onFlip }) {
  return (
    <article className={`card ${flipped ? 'flipped' : ''}`} onClick={onFlip}>
      <div className="card-face front">{front}</div>
      <div className="card-face back">{back}</div>
    </article>
  );
}

function ActionPanel({ onNext }) {
  return (
    <div className="action-row">
      <button className="next-button" type="button" onClick={onNext}>
        ⭢
      </button>
    </div>
  );
}

function FlashcardApp() {
  const [currentIndex, setCurrentIndex] = React.useState(0);
  const [isFlipped, setIsFlipped] = React.useState(false);

  const currentCard = cards[currentIndex];

  function showNextCard() {
    setCurrentIndex((prevIndex) => {
      if (cards.length <= 1) return prevIndex;
      let nextIndex = Math.floor(Math.random() * cards.length);
      while (nextIndex === prevIndex) {
        nextIndex = Math.floor(Math.random() * cards.length);
      }
      return nextIndex;
    });
    setIsFlipped(false);
  }

  function flipCard() {
    setIsFlipped((prevFlipped) => !prevFlipped);
  }

  return (
    <section className="hero-card">
      <CardHeader count={cards.length} />
      <div className="flashcard-area">
        <Flashcard front={currentCard.front} back={currentCard.back} flipped={isFlipped} onFlip={flipCard} />
        <ActionPanel onNext={showNextCard} />
      </div>
    </section>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<FlashcardApp />);
