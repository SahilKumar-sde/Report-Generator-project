

import React, { useEffect, useState } from "react"
import { Trash2, AlertCircle } from "lucide-react"
import ClipLoader from "react-spinners/ClipLoader"
import { signOut } from "firebase/auth"
import { auth } from "./firebase"
import { useNavigate } from "react-router-dom"
import axios from "axios"
import { toast } from "react-toastify"

const NewHome = () => {

const navigate = useNavigate()

const [users,setUsers] = useState([])
const [selectedUser,setSelectedUser] = useState("")
const [selectedUserId,setSelectedUserId] = useState("")
const [openCashBalance,setOpenCashBalance] = useState("")

const [reportType,setReportType] = useState("daily")
const [dailyDate,setDailyDate] = useState("")
const [monthYear,setMonthYear] = useState("")

const [symbols,setSymbols] = useState([])
const [selectedSymbol,setSelectedSymbol] = useState("")
const [margin,setMargin] = useState("")
const [closePrice,setClosePrice] = useState("")
const [symbolMargins,setSymbolMargins] = useState([])

const [expirySymbol,setExpirySymbol] = useState("")
const [expiryClosePrice,setExpiryClosePrice] = useState("")
const [expiryList,setExpiryList] = useState([])

const [loading,setLoading] = useState(false)

useEffect(()=>{

axios.get("https://apm-reports.devacms.com/users")
.then((res)=>{

if(res.data.success){
setUsers(res.data.data)
}

})
.catch((err)=>console.log(err))

},[])

const handleLogout = async()=>{

try{

await signOut(auth)
localStorage.removeItem("token")
navigate("/")
toast.success("Logout Successfully")

}catch(error){

toast.error("Error logging out")

}

}

const handleUserChange = (e)=>{

const userId = e.target.value

setSelectedUser(userId)
setSymbolMargins([])
setSymbols([])

axios.get(`https://apm-reports.devacms.com/openPosSymbols?userId=${userId}`)
.then((res)=>{

if(res.data.success){
setSymbols(res.data.data)
}

})
.catch((err)=>{

console.log(err)
setSymbols([])

})

}

const handleAdd = ()=>{

if(!selectedSymbol || !margin || !closePrice) return

const alreadyAdded = symbolMargins.some(item => item.symbol === selectedSymbol)
if(alreadyAdded){
toast.error("Symbol already added")
return
}

const selectedObj = symbols.find((item)=> item.symbol === selectedSymbol)

if(!selectedObj) return

const calculatedTotal = selectedObj.units * Number(margin)

const newItem = {

symbol:selectedObj.symbol,
units:selectedObj.units,
margin:Number(margin),
closePrice:parseFloat(Number(closePrice).toFixed(5)),
total:calculatedTotal

}

setSymbolMargins((prev)=>[...prev,newItem])

setSelectedSymbol("")
setMargin("")
setClosePrice("")

}

const handleRemove = (index)=>{

setSymbolMargins((prev)=> prev.filter((_,i)=> i !== index))

}

const handleAddExpiry = ()=>{

if(!expirySymbol || !expiryClosePrice) return

const newItem = {

symbol:expirySymbol,
closePrice:parseFloat(Number(expiryClosePrice).toFixed(5))

}

setExpiryList((prev)=>[...prev,newItem])

setExpirySymbol("")
setExpiryClosePrice("")

}

const handleRemoveExpiry = (index)=>{

setExpiryList((prev)=> prev.filter((_,i)=> i !== index))

}

const grandTotal = symbolMargins.reduce((sum,item)=> sum + item.total ,0)

const handleGeneratePDF = async()=>{

try{

if(reportType === "daily" && !dailyDate){
toast.error("Please select date")
return
}

if(reportType === "monthly" && !monthYear){
toast.error("Please select month")
return
}

setLoading(true)

const finalMargin = symbolMargins.length > 0 ? grandTotal : 0

const symbolClosePrices = symbolMargins.map((item)=>({

symbol:item.symbol,
closePrice:item.closePrice

}))

const closePrices = [...symbolClosePrices , ...expiryList]

let payload = {}

if(reportType === "daily"){

const [year,month,day] = dailyDate.split("-")
const formattedDate = `${month}/${day}/${year}`

payload = {

reportType:"DAILY",
clientId:selectedUser,
openCash:Number(openCashBalance),
date:formattedDate,
margin:finalMargin,
closePrices:closePrices

}

}else{

const [year,month] = monthYear.split("-")

const monthNames = [
"Jan","Feb","Mar","Apr","May","Jun",
"Jul","Aug","Sep","Oct","Nov","Dec"
]

const formattedMonth = `${monthNames[Number(month)-1]} ${year}`

payload = {

reportType:"MONTHLY",
clientId:selectedUser,
openCash:Number(openCashBalance),
date:formattedMonth,
margin:finalMargin,
closePrices:closePrices

}

}

console.log("========== FINAL PAYLOAD ==========")
console.log(JSON.stringify(payload,null,2))
console.log("===================================")

const response = await axios.post(

"https://apm-reports.devacms.com/generate-pdf",
payload,
{responseType:"blob"}

)

const file = new Blob([response.data],{type:"application/pdf"})
const fileURL = URL.createObjectURL(file)

const selectedUserObj = users.find(u => u.userId === selectedUser)
const userName = selectedUserObj ? selectedUserObj.name : "User"

const fileName =
reportType === "monthly"
? `MONTHLY_Statement_${userName}.pdf`
: `DAILY_Statement_${userName}.pdf`

const link = document.createElement("a")
link.href = fileURL
link.download = fileName
document.body.appendChild(link)
link.click()
document.body.removeChild(link)

}catch(error){

console.error(error.response?.data || error.message)
toast.error("Failed to generate PDF")

}
finally{

setLoading(false)

}

}

const isDisabled =
!selectedUser ||
!openCashBalance ||
loading

return (

<div className="min-h-screen bg-linear-to-br from-orange-100 via-orange-50 to-orange-50 p-4 sm:p-8">

<div className="p-10 flex justify-between">

<h1 className="text-3xl text-orange-500 font-bold">
Welcome Admin
</h1>

<button
onClick={handleLogout}
className="bg-orange-500 text-white px-3 py-1 rounded-lg"
>
Logout
</button>

</div>

<div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-xl p-8 space-y-6">

<div>

<label className="text-sm font-semibold">Select User</label>

<select
value={selectedUser}
onChange={handleUserChange}
className="w-full border-2 border-gray-200 p-4 rounded-xl"
>

<option value="">Choose user</option>

{users.map((user)=>(
<option key={user.userId} value={user.userId}>
{user.name}
</option>
))}

</select>

</div>

<div>

<label className="text-sm font-semibold">Open Cash Balance</label>

<input
type="number"
value={openCashBalance}
onChange={(e)=>setOpenCashBalance(e.target.value)}
className="w-full border-2 border-gray-200 p-4 rounded-xl"
/>

</div>

<div className="grid grid-cols-2 gap-3">

<button
onClick={()=>setReportType("daily")}
className={`p-4 rounded-xl ${
reportType==="daily"
? "bg-orange-500 text-white text-xl"
: "bg-zinc-300"
}`}
>
Daily
</button>

<button
onClick={()=>setReportType("monthly")}
className={`p-4 rounded-xl ${
reportType==="monthly"
? "bg-orange-500 text-white text-xl"
: "bg-zinc-300"
}`}
>
Monthly
</button>

</div>

{reportType==="daily" ? (

<input
type="date"
value={dailyDate}
onChange={(e)=>setDailyDate(e.target.value)}
className="w-full border-2 border-gray-200 p-4 rounded-xl"
/>

):( 

<input
type="month"
value={monthYear}
onChange={(e)=>setMonthYear(e.target.value)}
className="w-full border-2 border-gray-200 p-4 rounded-xl"
/>

)}

{symbols.length > 0 ? (

<>

<div className="grid grid-cols-3 gap-4">

<select
value={selectedSymbol}
onChange={(e)=>setSelectedSymbol(e.target.value)}
className="border-2 border-gray-200 p-4 rounded-xl"
>

<option value="">Select Symbol</option>

{symbols.map((item,index)=>(
<option key={index} value={item.symbol}>
{item.symbol} (Units:{item.units})
</option>
))}

</select>

<input
type="number"
placeholder="Margin"
value={margin}
onChange={(e)=>setMargin(e.target.value)}
className="border-2 border-gray-200 p-4 rounded-xl"
/>

<input
type="number"
placeholder="Close Price"
value={closePrice}
onChange={(e)=>setClosePrice(e.target.value)}
className="border-2 border-gray-200 p-4 rounded-xl"
/>

</div>

<button
onClick={handleAdd}
className="w-full bg-orange-500 text-white py-3 rounded-xl"
>
Add Symbol
</button>

</>

) : (

<div className="bg-gray-100 p-6 rounded-xl flex items-center justify-center gap-3 text-gray-600 font-semibold">

<AlertCircle className="w-5 h-5 text-orange-500"/>

<span>No Open Positions</span>

</div>

)}

{symbolMargins.map((item,index)=>(

<div
key={index}
className="flex justify-between bg-gray-100 p-3 rounded-xl"
>

<div>
{item.symbol} | Units:{item.units} | Margin:{item.margin} | Close:{item.closePrice} | Total:{item.total}
</div>

<button onClick={()=>handleRemove(index)}>
<Trash2 className="w-4 h-4 text-red-500"/>
</button>

</div>

))}

<div className="bg-green-100 p-4 rounded-xl font-bold text-green-700">
Grand Total: {symbols.length === 0 ? 0 : grandTotal}
</div>

<hr/>

<h2 className="font-bold text-lg">Expiry</h2>

<div className="grid grid-cols-3 gap-4">

<input
type="text"
placeholder="Enter Expiry Symbol"
value={expirySymbol}
onChange={(e)=>setExpirySymbol(e.target.value)}
className="border-2 border-gray-200 p-4 rounded-xl"
/>

<input
type="number"
placeholder="Expiry Close Price"
value={expiryClosePrice}
onChange={(e)=>setExpiryClosePrice(e.target.value)}
className="border-2 border-gray-200 p-4 rounded-xl"
/>

<button
onClick={handleAddExpiry}
className="bg-orange-500 text-white rounded-xl"
>
Add
</button>

</div>

{expiryList.map((item,index)=>(

<div
key={index}
className="flex justify-between bg-gray-100 p-3 rounded-xl mt-2"
>

<div>
{item.symbol} | Close Price: {item.closePrice}
</div>

<button onClick={()=>handleRemoveExpiry(index)}>
<Trash2 className="w-4 h-4 text-red-500"/>
</button>

</div>

))}

<button
onClick={handleGeneratePDF}
disabled={isDisabled}
className="w-full hover:-translate-y-0.5 active:translate-y-0 hover:bg-green-500 bg-emerald-500 transition text-white text-xl font-black py-4 cursor-pointer rounded-xl flex justify-center"
>

{loading ? <ClipLoader size={20} color="#fff"/> : "Generate PDF Report"}

</button>

</div>

</div>

)

}

export default NewHome



