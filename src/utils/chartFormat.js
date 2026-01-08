export const formatChart = (arr) => {
    return arr?.map((e) => {
        return {
            name: e.divisionName,
            userCount: e.userCount,
        }
    })
}