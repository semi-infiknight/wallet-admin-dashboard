type DepositModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

const DepositModal = ({ isOpen, onClose }: DepositModalProps) => {
  const handleDeposit = () => {
    console.log("Depositing");
  };

  return (
    <>
      <div className={`${!isOpen && "hidden"} absolute `}>
        <div>
          <button onClick={onClose}>Cancel </button>
          <button onClick={() => handleDeposit()}> Deposit</button>
        </div>
      </div>
    </>
  );
};

export default DepositModal;
