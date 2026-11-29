import { Link } from "react-router";
import { penSquareIcon,Trash2Icon } from "lucide-react";
import {formatDate} from "../lib/utils";

const NoteCard = ({note}) => {
  return (
    <link 
    to={`/note/${note._id}`}
    className="card bg-base-100 hover:shadow-lg transition-all duration-200 border-t-4 border-solid border-green-400"
    >
      <div className="card-body">
        <h3 className="card-title text-base-content">{note.title}</h3>
        <p className="text-base-content/70 line-clamp-3">{note.content}</p>
        <div className="card-actions justify-between items-center mt-4">
          <span className="text-sm text-base-content/60">
          {formatDate(new Date(note.createdAt))}
          </span>
          <div className="flex items-center gap-1">
            <penSquareIcon className="size-4"/>
            <button className="btn bnt-ghost btn-xs text-error">
              <Trash2Icon className="size-4"/>
            </button>


          </div>

        </div>

      </div>
    </link>
  )
}

export default NoteCard