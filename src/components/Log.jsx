function Log({ turns }) {
  return (
    <div className="log-container">
      <h3 className="log-title">Game History</h3>
      <ol id="log" className="log-list">
        {turns.length === 0 ? (
          <li className="log-empty">No moves yet. Start playing!</li>
        ) : (
          turns.map((turn, index) => (
            <li key={`${turn.square.row}${turn.square.col}`} className="log-item">
              <div className="log-move">
                <span className="log-player">{turn.player}</span>
                <span className="log-action">placed at</span>
                <span className="log-coordinates">
                  Row {turn.square.row + 1}, Col {turn.square.col + 1}
                </span>
              </div>
              <span className="log-turn-number">#{turns.length - index}</span>
            </li>
          ))
        )}
      </ol>
    </div>
  );
}

export default Log;