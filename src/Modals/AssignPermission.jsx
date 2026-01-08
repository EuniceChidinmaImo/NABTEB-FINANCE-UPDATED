import Select from 'react-select'
import { Button, FormControl, FormLabel, Text, useToast } from '@chakra-ui/react'
import { convertArray } from '../utils/SelectFormat'
import { useFormik } from 'formik'
import * as Yup from 'yup';
import { assignPermissionToUser } from '../services/permissionService'
import { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import { fetchUserList } from '../redux/slices/userSlice'
import CustomModal from './CustomModal'

const AssignPermission = ({isOpen, onClose, selectedItem, data}) => {

    const toast = useToast();
    const dispatch = useDispatch();
    const divisionArray = convertArray(data);
    const [loading, setLoading] = useState(false);

    const formik = useFormik({
        initialValues: {
            userId: "",
            // divisionId: "",
            newDivisionId: "",
        },
        validationSchema: Yup.object({
            userId: Yup.string().required("required"),
            // divisionId: Yup.string().required("required"),
            newDivisionId: Yup.string().required("required"),
        }),
        onSubmit: async (values) => {
            setLoading(true);
            const res = await assignPermissionToUser(values);
            if (res?.isSuccessful) {
                setLoading(false);
                toast({
                    title: 'Created Successfully.',
                    description: res?.message,
                    status: 'success',
                    duration: 2000,
                    position: "top"
                })
                dispatch(fetchUserList(''));
                onClose();
            } else {
                setLoading(false);
                toast({
                    title: 'Failed.',
                    description: res?.message,
                    status: 'error',
                    duration: 2000,
                    position: "top"
                })
            }
        }
    })

    useEffect(() => {
        formik.setFieldValue("userId", selectedItem.id)
    }, [selectedItem]);

  return (
   <CustomModal isOpen={isOpen} onClose={onClose}>
        <Text fontSize={"xl"} fontWeight={"semibold"}>
            Assign Permission
        </Text>
        <form onSubmit={formik.handleSubmit}>
            <FormControl>
                <FormLabel>Permission</FormLabel>
                <Select 
                    classNamePrefix="select"
                    isClearable={true}
                    isSearchable={true}
                    name="newDivisionId"
                    onBlur={formik.handleBlur}
                    onChange={(newValue) => {
                        formik.setFieldValue("newDivisionId", newValue.value)
                    }}
                    options={divisionArray} 
                />
            </FormControl>
            <Button 
            isLoading={loading} 
            disabled={loading} 
            type="submit" 
            w={"100%"} 
            bg={"#005E39"} 
            color={"white"} 
            mt={6}>
                Submit
            </Button>
        </form>
   </CustomModal>
  )
}

export default AssignPermission