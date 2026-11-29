import { useState } from "react";
const CreatePage = () => {
  const [title,setTitle] = useState("");
  const [content,setContent] = useState("")
  const [loading,setLoading] = useState(false)

  const handleSubmit = () => {


  }
  return (
    <div className="min-h-screen bg-base-200">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <Link to ={"/"} className="btn btn-ghost mb-6">
          <ArrowLeftIcon className="size-5"/>
          back to Notes
          </Link>
          <div className="card bg-base-100">
            <div className="card-body">
              <h2 className="card-title text-2xl mb-4">Create New Note</h2>
              <form onSubmit={handleSubmit}/>
              <div className="form-control mb-4">
                <label className="label">
                  <span></span>
                </label>

              </div>
              

            </div>

          </div>

        </div>

      </div>
    </div>
  )
}

export default CreatePage