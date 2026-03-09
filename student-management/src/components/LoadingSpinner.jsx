import { Spinner } from "react-bootstrap"

function LoadingSpinner(){

return(

<div className="text-center mt-5">

<Spinner animation="border" variant="primary"/>

<p className="mt-3">Loading Students...</p>

</div>

)

}

export default LoadingSpinner