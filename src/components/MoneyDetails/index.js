import './index.css'

const MoneyDetails = props => {
  const {balanceAmt, expenses, income} = props

  return (
    <div className="listContainer">
      <div className="balanceCard">
        <img
          className="imgs"
          src="https://assets.ccbp.in/frontend/react-js/money-manager/balance-image.png "
          alt="balance"
        />
        <div className="rupeesCard">
          {' '}
          <p>Your Balance</p>
          <p className="rsParagraph" data-testid="balanceAmount">
            Rs {balanceAmt}
          </p>
        </div>
      </div>
      <div className="incomeCard">
        <img
          className="imgs"
          src="https://assets.ccbp.in/frontend/react-js/money-manager/income-image.png  "
          alt="income"
        />
        <div className="rupeesCard">
          {' '}
          <p>Your Income</p>
          <p className="rsParagraph" data-testid="incomeAmount">
            Rs {income}
          </p>
        </div>
      </div>
      <div className="expensesCard">
        <img
          className="imgs"
          src="https://assets.ccbp.in/frontend/react-js/money-manager/expenses-image.png "
          alt="expenses"
        />
        <div className="rupeesCard">
          {' '}
          <p>Your Expenses</p>
          <p className="rsParagraph" data-testid="expensesAmount">
            Rs {expenses}
          </p>
        </div>
      </div>
    </div>
  )
}

export default MoneyDetails
