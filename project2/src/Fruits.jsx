const fruits =['apple' ,'banana' ,'mango'];
const users = ["Ali", "Ahmed", "Sara"];
  const showUsers = true;
function Myfruits(){
  return (
    <>
    <ul>
   {fruits.map((fruit) => {
  return <li>{fruit}</li>;
})}
    </ul>
    {/* with keys  */}
      <ul>
   {
 fruits.map((fruit, index) => (
    <li key={index}>
      {index} - {fruit}
    </li>
  ))
}
    </ul>
    {/* show users */}
      <div>
      {showUsers ? (
        <ul>
          {users.map((user, index) => (
            <li key={index}>{user}</li>
          ))}
        </ul>
      ) : (
        <p>No users found</p>
      )}
    </div>
    </>
  )
}
export default Myfruits