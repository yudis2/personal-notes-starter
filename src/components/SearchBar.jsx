import React from "react";

class SearchBar extends React.Component{
    constructor(props){
        super(props);

        this.state = {
            search: '',
        }

        this.onValueChangeHandler = this.onValueChangeHandler.bind(this);
    }

    onValueChangeHandler(event){
        const searchValue = event.target.value;

        this.setState(() => {
            return {
                search: searchValue,
            };
        })

        this.props.onChange(searchValue);
    }

    render(){
        return (
            <div className="note-search">
                <input type="text" placeholder="Cari Catatan ..." value={this.state.search} onChange={this.onValueChangeHandler}/>
            </div>
        )
    }
}

export default SearchBar;