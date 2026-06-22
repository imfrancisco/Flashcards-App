const cards = [
  {
    front: 'What keyword starts a function definition in Python?',
    back: 'The keyword `def` is used to define a function in Python.',
    answer: 'def',
  },
  {
    front: 'How do you create a list with the values 1, 2, and 3?',
    back: 'Use square brackets: `my_list = [1, 2, 3]`.',
    answer: '[1, 2, 3]',
  },
  {
    front: 'What symbol is used for comments in Python?',
    back: 'A hash sign `#` begins a comment in Python code.',
    answer: '#',
  },
  {
    front: 'What operator tests equality between two values?',
    back: 'Use the `==` operator to compare two values for equality.',
    answer: '==',
  },
  {
    front: 'What is the output of `print(2 + 3 * 4)`?',
    back: 'The output is `14` because multiplication happens before addition.',
    answer: '14',
  },
  {
    front: 'What keyword starts a conditional branch in Python?',
    back: 'Use the `if` statement: `if condition:`.',
    answer: 'if',
  },
  {
    front: 'What statement imports the `math` module?',
    back: 'Write `import math` at the top of your Python file.',
    answer: 'import math',
  },
  {
    front: 'What built-in type stores text?',
    back: 'The `str` type stores text strings in Python.',
    answer: 'str',
  },
  {
    front: 'What list method adds an item to the end?',
    back: 'Call `append`, for example `my_list.append(4)`.',
    answer: 'append',
  },
  {
    front: 'What is an immutable ordered collection written with parentheses?',
    back: 'A tuple is an immutable ordered collection, written with parentheses.',
    answer: 'tuple',
  },
];

// Normalize a string so casing and ALL whitespace are ignored. This lets
// "list = [1,2,3]" match an answer stored as "[1, 2, 3]".
function normalize(text) {
  return text.toLowerCase().replace(/\s+/g, '');
}

// The guess counts as correct if the (normalized) answer appears anywhere in
// the (normalized) guess, so extra text like "my_list = " is tolerated.
function isGuessCorrect(guess, answer) {
  return normalize(guess).includes(normalize(answer));
}

function CardHeader({ count, currentStreak, longestStreak }) {
  return (
    <div className="hero-copy">
      <h2>Learn Python with Flashcards</h2>
      <h4>Practice Python concepts one card at a time and improve your coding recall.</h4>
      <div className="card-meta">
        <div className="meta-item">
          <span className="meta-label">Total cards</span>
          <span className="meta-value">{count}</span>
        </div>
        <div className="meta-item">
          <span className="meta-label">Current streak</span>
          <span className="meta-value">{currentStreak}</span>
        </div>
        <div className="meta-item">
          <span className="meta-label">Longest streak</span>
          <span className="meta-value">{longestStreak}</span>
        </div>
      </div>
    </div>
  );
}

function Flashcard({ front, back, flipped, canFlip, onFlip }) {
  return (
    <article className={`card ${flipped ? 'flipped' : ''} ${canFlip ? '' : 'locked'}`} onClick={onFlip}>
      <div className="card-face front">{front}</div>
      <div className="card-face back">{back}</div>
      {!canFlip && <span className="flip-hint">Submit a guess to unlock the answer</span>}
    </article>
  );
}

// Nested component that owns the guess input, submit button, and feedback line.
function GuessBox({ guess, status, onGuessChange, onSubmit }) {
  return (
    <form className={`guess-box ${status}`} onSubmit={onSubmit}>
      <label className="guess-label" htmlFor="guess-input">
        Your guess
      </label>
      <div className="guess-row">
        <input
          id="guess-input"
          className="guess-input"
          type="text"
          placeholder="Type your answer, then submit"
          value={guess}
          onChange={onGuessChange}
        />
        <button className="submit-button" type="submit">
          Submit
        </button>
      </div>
      {status === 'correct' && <p className="feedback feedback-correct">✓ Correct! Nicely done.</p>}
      {status === 'incorrect' && (
        <p className="feedback feedback-incorrect">✗ Not quite — flip the card to see the answer.</p>
      )}
    </form>
  );
}

// Nested component for ordered navigation with disabled states at the ends.
function NavControls({ onBack, onNext, onShuffle, isFirst, isLast }) {
  return (
    <div className="action-row">
      <button className="nav-button" type="button" onClick={onBack} disabled={isFirst}>
        ⭠ Back
      </button>
      <button className="nav-button shuffle-button" type="button" onClick={onShuffle}>
        ⤮ Shuffle Cards
      </button>
      <button className="nav-button" type="button" onClick={onNext} disabled={isLast}>
        Next ⭢
      </button>
    </div>
  );
}

function FlashcardApp() {
  const [deck, setDeck] = React.useState(cards); // array
  const [currentIndex, setCurrentIndex] = React.useState(0); // number
  const [isFlipped, setIsFlipped] = React.useState(false); // boolean
  const [guess, setGuess] = React.useState(''); // string
  const [status, setStatus] = React.useState('idle'); // 'idle' | 'correct' | 'incorrect'
  const [currentStreak, setCurrentStreak] = React.useState(0); // number
  const [longestStreak, setLongestStreak] = React.useState(0); // number
  // Front text of every card the user has already answered correctly.
  const [solved, setSolved] = React.useState([]); // array of strings

  const currentCard = deck[currentIndex];
  const isFirst = currentIndex === 0;
  const isLast = currentIndex === deck.length - 1;
  // The card can only be flipped after the user has submitted a guess.
  const canFlip = status !== 'idle';

  // Reset the per-card UI whenever we move to a different card.
  function resetCardState() {
    setIsFlipped(false);
    setGuess('');
    setStatus('idle');
  }

  function showNextCard() {
    // Guard against wrap-around: only advance when a next card exists.
    if (isLast) return;
    setCurrentIndex((prevIndex) => prevIndex + 1);
    resetCardState();
  }

  function showPreviousCard() {
    if (isFirst) return;
    setCurrentIndex((prevIndex) => prevIndex - 1);
    resetCardState();
  }

  function shuffleCards() {
    setDeck((prevDeck) => {
      const shuffled = [...prevDeck];
      // Fisher–Yates shuffle.
      for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
      }
      // Make sure the first card shown isn't one already answered correctly.
      // (Skip this if every card has been solved — then there's no other choice.)
      const firstUnsolved = shuffled.findIndex((card) => !solved.includes(card.front));
      if (firstUnsolved > 0) {
        [shuffled[0], shuffled[firstUnsolved]] = [shuffled[firstUnsolved], shuffled[0]];
      }
      return shuffled;
    });
    setCurrentIndex(0);
    resetCardState();
  }

  function flipCard() {
    // Block flipping until a guess has been submitted.
    if (!canFlip) return;
    setIsFlipped((prevFlipped) => !prevFlipped);
  }

  function handleGuessChange(event) {
    setGuess(event.target.value);
    // Clear stale feedback as soon as the user edits their guess.
    if (status !== 'idle') setStatus('idle');
  }

  function checkGuess(event) {
    event.preventDefault();
    const isCorrect = isGuessCorrect(guess, currentCard.answer);
    setStatus(isCorrect ? 'correct' : 'incorrect');

    if (isCorrect) {
      const nextStreak = currentStreak + 1;
      setCurrentStreak(nextStreak);
      // Keep the record only when the new streak beats it.
      setLongestStreak((record) => Math.max(record, nextStreak));
      // Remember this card so a shuffle won't surface it first again.
      setSolved((prevSolved) =>
        prevSolved.includes(currentCard.front) ? prevSolved : [...prevSolved, currentCard.front]
      );
    } else {
      setCurrentStreak(0);
    }
  }

  return (
    <section className="hero-card">
      <CardHeader count={deck.length} currentStreak={currentStreak} longestStreak={longestStreak} />
      <div className="flashcard-area">
        <Flashcard
          front={currentCard.front}
          back={currentCard.back}
          flipped={isFlipped}
          canFlip={canFlip}
          onFlip={flipCard}
        />
        <GuessBox guess={guess} status={status} onGuessChange={handleGuessChange} onSubmit={checkGuess} />
        <NavControls
          onBack={showPreviousCard}
          onNext={showNextCard}
          onShuffle={shuffleCards}
          isFirst={isFirst}
          isLast={isLast}
        />
      </div>
    </section>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<FlashcardApp />);
