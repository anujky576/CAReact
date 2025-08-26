//use rfce
import React, {useId} from 'react'
//useId is used to generate unique ids for the component, useful for accessibility and form elements

function InputBox({
    label,
    amount,
    onAmountChange,
    onCurrencyChange,
    currencyOptions = [],
    selectCurrency = "usd",
    amountDisable = false,
    currencyDisable = false,
    className = "",
}) {

    const amountInputId = useId();
    //useId is used to generate a unique id for the amount input field
   
    return (
        <div className={`bg-white p-3 rounded-lg text-sm flex ${className}`}>
            <div className="w-1/2">
                <label  htmlFor={amountInputId} className="text-black/40 mb-2 inline-block">
                    {label}
                </label>
                <input
                    id = {amountInputId}
                    className="outline-none w-full bg-transparent py-1.5"
                    type="number"
                    placeholder="Amount"
                    disabled={amountDisable}
                    value={amount}
                    onChange={(e) => onAmountChange && onAmountChange(Number(e.target.value))}
                    c
                />
            </div>
            <div className="w-1/2 flex flex-wrap justify-end text-right">
                <p className="text-black/40 mb-2 w-full">Currency Type</p>
                <select
                    className="rounded-lg px-1 py-1 bg-gray-100 cursor-pointer outline-none"
                    value={selectCurrency}
                    onChange={(e) => onCurrencyChange && onCurrencyChange(e.target.value)}
                    disabled={currencyDisable}
                    
                >
                    
                        {currencyOptions.map((currency) => (
                            <option key={currency}
                            value={currency}>
                            {currency.toUpperCase()}
                            {/* toUpperCase() is used to display currency in uppercase */}
                            </option>
                        ))}
                        //Agr loop chaiye to key ka dhyan rkhe 
                
                </select>
            </div>
        </div>
    );
}

export default InputBox;

