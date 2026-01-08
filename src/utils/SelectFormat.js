export const convertArray = (arr) => {
  return arr?.map((item) => {
    return {
      label: item?.name,
      value: item?.id,
    };
  });
};

export const convertExpenseArray = (arr, type) => {
  return arr?.map((item) => {
    if (type && type === "code") {
      return {
        label: item?.expenditure.name,
        value: item?.expenditure.code,
        subAccount: item?.expenditure?.subExpenditures,
        amount: item?.amount,
        id: item?.id,
      };
    }
    return {
      label: item?.amount,
      value: item?.amount,
    };
  });
};

export const convertExpenditureVoucherArray = (arr) => {
  return arr?.map((item) => {
    return {
      label: `${item?.accountName} - (${item?.accountType})`,
      value: item?.id,
      subAccount: item?.subAccounts,
      accountNumber: item?.accountNumber,
    };
  });
};

export const convertSubExpenditureArray = (arr) => {
  return arr?.map((item) => {
    return {
      label: `${item?.accountName}`,
      value: item?.id,
      subAccount: item?.subAccounts,
      accountNumber: item?.accountNumber,
    };
  });
};

export const convertExpenditureArray = (arr) => {
  return arr?.map((item) => {
    return {
      label: item?.name || `${item?.accountName} (${item?.accountType})`,
      value: item?.code || item?.accountNumber,
      id: item?.id,
    };
  });
};

export const convertExpenditureArrayNew = (arr) => {
  return arr?.map((item) => {
    return {
      label: item?.accountName,
      value: item?.accountNumber,
      name: item?.accountName,
    };
  });
};




export const convertExpenditureArray2 = (arr) => {
  return arr?.map((item) => {
    return {
      label: item?.accountName,
      value: item?.code,
      id: item?.id,
    };
  });
};

export const convertBudgetArray = (arr) => {
  return arr?.map((item) => {
    return {
      label: item?.budgetType,
      value: item?.id,
    };
  });
};

export const convertExpenseTypeArray = (arr) => {
  return arr?.map((item) => {
    return {
      label: item?.name,
      value: item?.value,
    };
  });
};

export const formatchartData = (arr) => {
  return arr?.map((item) => {
    let numericString = item?.totalAmount?.replace(/[^\d.-]/g, "");
    // Parse the string into a number
    let amount = parseFloat(numericString);
    return {
      name: item?.name,
      value: amount,
    };
  });
};

export const formatBarData = (arr) => {
  return arr?.map((item) => {
    let numericString = item?.totalAmount?.replace(/[^\d.-]/g, "");
    // Parse the string into a number
    let amount = parseFloat(numericString);
    return {
      name: item?.budgetCategory,
      value: amount,
    };
  });
};
