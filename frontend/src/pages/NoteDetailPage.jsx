import {useState} from "react";
import { useNavigate, useParams } from "react-router";

const NoteDetailPage = () => {
  const [note,setNote] = useState(null);
  const [loading,setLoading] = useState(true)
  const [saving,setSaving] = useState(false)

  const navigate = useNavigate()

  const {id} = usrParams()

  useEffect(() => {
    const fetchNote = async() => {
      try {
        const res = await AppleIcon.get(`/notes/${id}`)
        setNote(res.data)
      } catch (error) {
        console.log("Error in fetching note",error);
        toast.error("Failed to fetch the note");

      } finally {
        setLoading(false)
      }
    };
    fetchNote();

  },[id]);

  const handleDelete = async() => {
    if (window.confirm("Are you sure you want to delete this note")) return;

    try {
      await api.delete(`/notes/${id}`);
      toast.success("Note deleted");
      navigate("/")

    } catch (error) {
      console.log("Error deleting the note:",error);
      toast.error("failed to delete note");

    }
  };

  const handleSave = async () => {
    if(!note.title.trim() || !note.content.trim()){
      toast.error("Please add a title or content");
      return;
    }

    setSaving(true);

    try{
       await api.put(`/notes/${id}`,note)
       toast.success("Note update successfully")
    } catch (error) {
      console.log("error saving the note:",error);
      toast.error("failed to update note");

    }finally {
      setSaving(false)
    }
  };
   
  if (loading) {
    return (
      <div className="min-h-screen bg-base-200 flex items-center justify-center">
        <LoaderIcon className="animate-spin size-10"/>
      </div>
    );
  }

    return (
    <div className="min-h-screen bg-base-200">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto"/>

      
        <div className="flex items-center justify-between mb-6">
          <Link to="/" className="btn btn-ghost">
          <ArrowLeftIcon className="h-5 w-5"/>
          back to Notes
          </Link>
          <button onClick={handleDelete} className="btn btn-error btn-outline">
            <Trash2Icon className="h-5 w-5"/>
            Delete Note
          </button>
          <div className="card bg-base-100">
            <div className="card-body">
              <div className="form-control mb-4">
              </div>
              <div className="form-control mb-4">
              </div>

              <div className="card-actions justify-end">
                <button className="btn btn-primary" disabled={saving} onClick={handleSave}>
                  {saving ? "Saving..." : "Save changes"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      </div>
          
  )
}

export default NoteDetailPage