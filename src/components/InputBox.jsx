import { useId } from "react";

const InputBox = ({
    lable = "lable",
    amount,
    onAmountChange,
    onCurrencyChange,
    currencyOptions = [],
    selectCurrency = "usd",
    amountDisable = false,
    currencyDisable = false,
    className = "",
}) => {


    const amountInputId = useId()

    return (
        <div className={`bg-white p-3 w-1/3 rounded-lg text-sm flex mt-30 justify-center ${className}`}>
            <div className="w-1/2">
                <label htmlFor={amountInputId} className="text-black/40 mb-2 inline-block">
                    {lable}
                </label>
                <input
                    id={amountInputId}
                    className="outline-none w-full bg-transparent py-1.5"
                    type="number"
                    placeholder="Amount"
                    disabled={amountDisable}
                    value={amount}
                    onChange={() => onAmountChange && onAmountChange(Number(e.target.value))}
                />
            </div>
            <div className="w-1/2 flex flex-wrap justify-end text-right">
                <p className="text-black/40 mb-2 w-full">Currency Type</p>
                <div
                    className="rounded-lg px-1 py-1 bg-gray-100 cursor-pointer outline-none"

                >

                    <select value={selectCurrency}
                        onChange={() => onCurrencyChange && onCurrencyChange(e.target.value)}
                        disabled={currencyDisable}
                    >


                        {currencyOptions.map((currency) => (
                            <option key={currency} value={currency}>{currency}</option>
                        ))}

                    </select>
                </div>
            </div>
        </div>
    );
}

export default InputBox;
