import { useEffect, useState} from "react"
import axios from "axios"
import {useShop} from "../ShopeContext"
import toast from "react-hot-toast"
const Payment = () => {
    const initialPayment = {
        evc: false,
        zaad: false,
        sahal: false,
    }
    const [paymentMethod, setPaymentMethod] = useState (initialPayment)
    const [updated, setUpdated] = useState(false)
    const [phone, setPhone] = useState("")
    const [loading, setLoading] = useState(false)
    const {total, clearCart} = useShop()

    useEffect(() => {}, [updated])

    const handleSubmit = (event) => {
        event.preventDefault()
        if(!phone) return toast.error("phone is emty")
            processPayment()
    }
    const processPayment = async() => {
        const body = {
            schemaVersion: "1.0",
            requestId: "10111331033",
            timestamp: "1590587436057686",
            channelName: "WEB",
            serviceName: "API_PURCHASE",
            serviceParams: {
                merchantUid: process.env.REACT_APP_MERCHANT_U_ID,
                apiUserId: process.env.REACT_APP_MERCHANT_API_USER_ID,
                apiKey: process.env.REACT_APP_MERCHANT_API_KEY,
                paymentMethod: "mwallet_account",
                payerInfo: {
                    accountNo: phone,
                },
                transactionInfo: {
                    referenceId: "12334",
                    invoiceId: "7896504",
                    amount: total,
                    currency: "USD",
                    description: "React Shoping Cart"
                }
            }
        }
        setLoading(true)
        const {data} = await axios.post("https://api.waafi.com/asm", body)
        setLoading(false)


    
    }
    return (
        <div>
            <h2>Pay with</h2>
            <div className="payment-cards">

            <div className={`payment-card ${paymentMethod.zaad && "selected"}`} 
                 onClick={() => setPaymentMethod({
                ...initialPayment, zaad: true  })}>
                
                    <h3>Zaad Service</h3>
    
                
             </div>
            <div className={`payment-card ${paymentMethod.evc && "selected"}`} 
                 onClick={() => setPaymentMethod({
                ...initialPayment, evc: true })}>
                
                    <h3>Evc Plus</h3>
                
             </div>
            <div className={`payment-card ${paymentMethod.sahal && "selected"}`}
                 onClick={() => setPaymentMethod({
                ...initialPayment, sahal: true  })}>
                
                    <h3>Sahal</h3>
                </div>
             <form onSubmit={handleSubmit}>
                <input type="text" className="form-control" placeholder="+2526"
                onChange={(e) => setPhone(e.target.value)}/>
                <button className="btn-proceed">{loading ? "loading..." : "Proceed"}</button>
             </form>
             </div>
        </div>
    )
}

export default Payment