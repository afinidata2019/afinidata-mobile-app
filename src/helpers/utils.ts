const awaitTo = (promise: any) =>
  promise
    .then((resp: any) => ({ data: resp.data, error: null }))
    .catch((error: any) => ({ error }));

export default awaitTo;
