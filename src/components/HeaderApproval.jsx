import { CgAddR } from "react-icons/cg";
import { IoSearchOutline } from "react-icons/io5";
import { FiDownload } from "react-icons/fi";
import { Box } from "@chakra-ui/react";
import { downloadCSV } from "../services/downloadService";
import { fetchGetWorkFlow } from "../redux/slices/workflowSlice";
import { useDispatch } from "react-redux";

const HeaderApproval = ({ onOpen, searchTerms, setSearchTerms }) => {
  
  const dispatch = useDispatch();
  const handleDownload = async () => {
    const response = await downloadCSV('Aproval');
    const url = window.URL.createObjectURL(new Blob([response])) 
    const link = document.createElement('a')
    link.href = url
    link.setAttribute('download', "approval.csv")
    document.body.appendChild(link)
    link.click()
    link.remove()
  }

  const handleChange = (value) => {
    if(value !== ""){
      setSearchTerms(value);
    }else{
      setSearchTerms("");
      dispatch(fetchGetWorkFlow(''));
    }
  }

  const handleSearch = async () => {
    dispatch(fetchGetWorkFlow(searchTerms))
  }

  return (
    <div className="w-full">
      <h3 className="text-xl text-gray-500 font-semibold px-4 ">Approval Workflow</h3>
      <Box mt={6}>
        <div className="flex justify-between p-4 pr-10 rounded-t-sm">
          <div className="flex items-center gap-3 border">
            <input
              type="search"
              value={searchTerms}
              onChange={(e) => handleChange(e.target.value)}
              placeholder="Search workflow"
              className="border-none focus:outline outline-none text-sm pl-2"
            />
            <div className="bg-gray-300 p-2.5">
              <IoSearchOutline className="cursor-pointer"  onClick={() => handleSearch()}/>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button
              to="/"
              className="bg-green-300 mr-5 p-2 rounded-sm flex items-center text-[#0C1F4B] text-sm"
              onClick={() => {
                onOpen();
              }}
            >
              Add Approval Workflow
              <CgAddR className="ml-3 w-10" />
            </button>

            <button
              type="button"
              onClick={() => handleDownload()}
              className="bg-white border text-[#0C1F4B] px-6 py-2 rounded-sm flex items-center text-sm"
            >
              CSV
              <FiDownload className="text-[#0C1F4B] ml-2" />
            </button>
          </div>
        </div>
      </Box>
    </div>
  );
};

export default HeaderApproval;
