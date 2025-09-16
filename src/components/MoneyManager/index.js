import {Component} from 'react'

import {v4} from 'uuid'

import MoneyDetails from '../MoneyDetails'

import TransactionItem from '../TransactionItem'

import './index.css'

const transactionTypeOptions = [
  {
    optionId: 'INCOME',
    displayText: 'Income',
  },
  {
    optionId: 'EXPENSES',
    displayText: 'Expenses',
  },
]

class MoneyManager extends Component {
  state = {
    balance: 0,
    expenses: 0,
    income: 0,
    transactinsList: [],
    title: '',
    amount: '',
    option: 'INCOME',
  }

  onChangeInput = event => {
    this.setState({title: event.target.value})
  }

  onChangeAmount = event => {
    this.setState({amount: event.target.value})
  }

  onChangeOption = event => {
    this.setState({option: event.target.value})
  }

  onClickDelete = id => {
    const {transactinsList} = this.state
    const newFilterList = transactinsList.filter(eachItem => eachItem.id !== id)
    this.setState({transactinsList: newFilterList})
  }

  balanceAmount = () => {
    let balances = 0
    let incomes = 0
    let expensess = 0
    const {transactinsList} = this.state
    transactinsList.forEach(eachItem => {
      if (eachItem.option === 'INCOME') {
        incomes += parseInt(eachItem.amount)
      } else {
        expensess += parseInt(eachItem.amount)
      }
    })
    balances = incomes - expensess
    return balances
  }

  expensesAmount = () => {
    let expensess = 0
    let incomes = 0
    const {transactinsList} = this.state
    transactinsList.forEach(eachItem => {
      if (eachItem.option === 'INCOME') {
        incomes += parseInt(eachItem.amount)
      } else {
        expensess += parseInt(eachItem.amount)
      }
    })
    return expensess
  }

  incomeAmount = () => {
    let incomes = 0
    let expensess = 0
    const {transactinsList} = this.state
    transactinsList.forEach(eachItem => {
      if (eachItem.option === 'INCOME') {
        incomes += parseInt(eachItem.amount)
      } else {
        expensess += parseInt(eachItem.amount)
      }
    })
    return incomes
  }

  onSubmit = event => {
    event.preventDefault()

    const {title, amount, option} = this.state

    const newTranscation = {id: v4(), title, amount, option}

    if (option === 'INCOME') {
      const incomeNew = parseInt(amount)
      this.setState(prevState => {
        const newbal = prevState.income - prevState.expenses
        return {
          balance: newbal + incomeNew,
          income: prevState.income + incomeNew,
        }
      })
    }
    if (option === 'EXPENSES') {
      const expensesNew = parseInt(amount)
      this.setState(prevState => {
        const basdf = expensesNew + prevState.expenses

        const newsubvalue = prevState.income - basdf

        return {
          balance: newsubvalue,
          expenses: prevState.expenses + expensesNew,
        }
      })
    }
    this.setState(prevState => ({
      id: v4(),
      title: '',
      amount: '',
      option,
      transactinsList: [...prevState.transactinsList, newTranscation],
    }))
  }

  render() {
    const {
      balance,
      income,
      expenses,
      transactinsList,
      title,
      amount,
    } = this.state
    const balanceAmt = this.balanceAmount()
    const incomeAmt = this.incomeAmount()
    const expenseAmt = this.expensesAmount()
    return (
      <div className="mainContainer">
        <div className="welcomeCard">
          <h1 className="richard">Hi, Gupta</h1>
          <p>
            Welcome back to your <span>Money Manager</span>
          </p>
        </div>
        <ul>
          <MoneyDetails
            balanceAmt={balanceAmt}
            income={incomeAmt}
            expenses={expenseAmt}
          />
        </ul>{' '}
        <div className="thirdMainContainer">
          <form onSubmit={this.onSubmit}>
            {' '}
            <div className="addTransactionCard">
              <h1>Add Transactions</h1>
              <label htmlFor="input">TITLE</label>
              <br />
              <input
                id="input"
                onChange={this.onChangeInput}
                type="input"
                value={title}
                placeholder="INPUT"
              />
              <br />
              <label htmlFor="amount">AMOUNT</label>
              <br />
              <input
                id="amount"
                type="input"
                onChange={this.onChangeAmount}
                value={amount}
                placeholder="AMOUNT"
              />
              <h1 htmlFor="select">TYPE</h1>

              <select type="select" id="select" onChange={this.onChangeOption}>
                <option
                  id={transactionTypeOptions[0].optionId}
                  value={transactionTypeOptions[0].optionId}
                >
                  {transactionTypeOptions[0].displayText}
                </option>
                <option
                  id={transactionTypeOptions[1].optionId}
                  value={transactionTypeOptions[1].optionId}
                >
                  {transactionTypeOptions[1].displayText}
                </option>
              </select>

              <br />
              <button type="submit" className="addButton">
                Add
              </button>
            </div>
          </form>
          <div className="transactionItemCard">
            <h1>History</h1>
            <div className="transactionItemHeadCard">
              <p>Title</p>
              <p>Amount</p>
              <p>Type</p>
              <p className="empty">k</p>
            </div>
            <ul className="ulTransactionItems">
              {transactinsList.map(eachItem => (
                <TransactionItem
                  eachItem={eachItem}
                  key={eachItem.id}
                  onClickButton={this.onClickDelete}
                />
              ))}
            </ul>
          </div>{' '}
        </div>
      </div>
    )
  }
}

export default MoneyManager
