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

  console.log ({note});
   
  if (loading) {
    return (
      <div className="min-h-screen bg-base-200 flex items-center justify-center">
        <LoaderIcon className="animate-spin size-10"/>
      </div>
    );
  }

    return (
    <div className="min-h-screen bg-base-200">
      <div className="container mx-auto px-4 py-8"></div>
    </div>
  )
}

export default NoteDetailPage