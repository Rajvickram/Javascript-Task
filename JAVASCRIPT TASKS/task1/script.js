const button=document.getElementById('button')
const toasts=document.getElementById('toasts')
const message=['message1',
'message2',
'message3',
'message4']
const types=['info','success','error']
button.addEventListener('click',()=>createnotification())
 
function createnotification(message= null, type= null)
{
    const notif=document.createElement('div')
    notif.classList.add('toast')
    notif.classList.add(type ? type : getRandomType())

    notif.innerText=message?message:getRandomMessage()
     toasts.appendChild(notif)
     setTimeout(()=>
    {
        notif.remove()},3000
    )
}
function getRandomMessage()
{
    return message[Math.floor(Math.random()*message.length)]

}
function getRandomType()
{
    return types[Math.floor(Math.random()*types.length)]
}