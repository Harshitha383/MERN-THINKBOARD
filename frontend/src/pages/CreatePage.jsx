import { useState } from "react";
import { link } from "react-router"
const CreatePage = () => {
  const [title,setTitle] = useState("");
  const [content,setContent] = useState("");
  const [loading,setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if(!title.trim() || !content.trim()){
      toast.error("All fields are required")
      return;
    }

    setLoading(true)
    try{
      await api.post("/notes",{
        title,
        content,
      
      });

      api.post("/users")
      toast.success("Note created successfully!");
      Navigate("/");
    } catch (error) {
      console.log("Error creating note",error);
      if(error.response.status === 429){
        toast.error("Slow down! you're creating notes too fast",
          {
            duration:4000,
          icon:"©",
        });
      } else {
        toast.error("failed to create note")
      }

    } finally{
      setLoanding(false)
    }

  };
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
                  <span className="label-text">Title</span>
                </label>
                <input type="text"
                placeholder="Note Title"
                className="input input-bordered"
                value={title}
                onChange={(e) => setTitle(e.target.value)} />

              </div>
              <div className="card-actions justify-end">
                <button type="submit" className="btn btn-primary" disabled={loading}>
                  {loading ? "creating..." : "Create Note"}
                </button>
              </div>
              

            </div>

          </div>

        </div>

      </div>
    </div>
  )
}

export default CreatePage