import React from "react";

class NoteInput extends React.Component{
    constructor(props){
        super(props);

        this.state = {
            id: +new Date(),
            title: '',
            body: '',
            createdAt: new Date().toISOString(),
            archived: false,
            charLimit: 50
        }

        this.onTitleChangeEventHandler = this.onTitleChangeEventHandler.bind(this);
        this.onBodyChangeEventHandler = this.onBodyChangeEventHandler.bind(this);
        this.onSubmitEventHandler = this.onSubmitEventHandler.bind(this);
    }

    onTitleChangeEventHandler(event){
        const title = event.target.value;
        const limit = 50;
        if (title.length <= limit) {
            const sisaLimit = limit - title.length;
            this.setState(() => {
                return {
                    title: event.target.value,
                    charLimit: sisaLimit >= 0 ? sisaLimit : 0,
                }
            })

        }
    }

    onBodyChangeEventHandler(event){
        this.setState(() => {
            return {
                body: event.target.value,
            }
        });
    }

    onSubmitEventHandler(event){
        event.preventDefault();
        this.props.addNote(this.state);
        
        this.setState(() => {
            return {
                title: '',
                body: '',
            }
        })
    }

    render(){
        return (
            <div className="note-input">
                <h2>Buat Catatan</h2>
                <p className="note-input__title__char-limit" placeholder="Sisa karakter" onKeyDown={this.titleChangeHandler}>Sisa karakter : {this.state.charLimit}</p>
                <form onSubmit={this.onSubmitEventHandler}>
                    <input type="text" placeholder="Masukkan Nama Catatan" className="note-input__title" required value={this.state.title} onChange={this.onTitleChangeEventHandler} />
                    <input type="text" placeholder="Masukkan Isi Catatan" required className="note-input__body" value={this.state.body} onChange={this.onBodyChangeEventHandler}/>
                    <button type="submit">Buat Catatan</button>
                </form>
            </div>
        )
    }
}

export default NoteInput;