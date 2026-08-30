function ConfirmDialog({ message, onConfirm, onCancel }) {

    return (

        <div className="modal">

            <div className="modal-content">

                <h3>{message}</h3>

                <div className="button-group">

                    <button onClick={onConfirm}>

                        Yes

                    </button>

                    <button onClick={onCancel}>

                        No

                    </button>

                </div>

            </div>

        </div>

    );

}

export default ConfirmDialog;