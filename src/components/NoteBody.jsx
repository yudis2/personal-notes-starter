import React from "react";
import { getInitialData } from "../utils";
import NoteInput from "./NoteInput";
import NoteList from "./NoteList";

class NoteBody extends React.Component{
    constructor(props){
        super(props);
        this.state = {
            notes: getInitialData(),
            searchTitle: '',
        }

        this.onAddNoteHandler = this.onAddNoteHandler.bind(this);
        this.onDeleteHandler = this.onDeleteHandler.bind(this);
        this.onArchivedHandler = this.onArchivedHandler.bind(this);
    }

    onDeleteHandler(id){
        const notes = this.state.notes.filter((note) => note.id !== id);
        this.setState({ notes });
    }

    onArchivedHandler(id){
        this.setState((prevState) => {
            return {
                notes : prevState.notes.map((note) => 
                note.id === id ? {...note, archived : !note.archived} : note)
            }
        })
    }

    onAddNoteHandler({ title, body, createdAt, archived }){
        this.setState((prevState) => {
            return {
                notes: [
                    ...prevState.notes,
                    {
                        id: +new Date(),
                        title,
                        body,
                        createdAt,
                        archived,
                    }
                ]
            }
        })
    }

    onSearchBarHandler(searchedTitle){
        this.setState(() => {
            return {
                searchTitle: searchedTitle.trim().toLowerCase()
            }
        })
    }

    render(){
        
        return (
            <div className="note-app__body">
                <NoteInput addNote={this.onAddNoteHandler} />
                <h2>Catatan Aktif</h2>
                <NoteList notes={this.state.notes} onDelete={this.onDeleteHandler}/>
                <h2>Catatan Arsip</h2>
                <NoteList notes={this.state.notes} onDelete={this.onDeleteHandler}/>
            </div>
        )
    }
}

export default NoteBody;