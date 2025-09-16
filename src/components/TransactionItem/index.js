import './index.css'

const TransactionItem = props => {
  const {eachItem, onClickButton, key} = props
  const {title, amount, option, id} = eachItem

  const onClicked = () => {
    onClickButton(id)
  }

  return (
    <li key={key}>
      <div className="container">
        <p>{title} </p>
        <p>Rs {amount} </p>
        <p>{option} </p>
        <button type="button" onClick={onClicked}>
          <img
            data-testid="delete"
            className="deleteimg"
            src="https://assets.ccbp.in/frontend/react-js/money-manager/delete.png "
            alt="delete"
          />
        </button>
      </div>
    </li>
  )
}

export default TransactionItem
