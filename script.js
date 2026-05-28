const elements = {
  idInstance: document.getElementById("idInstance"),
  apiTokenInstance: document.getElementById("apiTokenInstance"),
  chatIdMessage: document.getElementById("chatIdMessage"),
  message: document.getElementById("message"),
  chatIdFile: document.getElementById("chatIdFile"),
  fileUrl: document.getElementById("fileUrl"),
  response: document.getElementById("response"),
  getSettingsBtn: document.getElementById("getSettingsBtn"),
  getStateInstanceBtn: document.getElementById("getStateInstanceBtn"),
  sendMessageBtn: document.getElementById("sendMessageBtn"),
  sendFileByUrlBtn: document.getElementById("sendFileByUrlBtn")
};

function showResponse(data) {
  elements.response.value = JSON.stringify(data, null, 2);
}

function showError(message, details) {
  showResponse({
    error: message,
    details: details || null
  });
}

function getTrimmedValue(input) {
  return input.value.trim();
}

function validateBaseFields() {
  const idInstance = getTrimmedValue(elements.idInstance);
  const apiTokenInstance = getTrimmedValue(elements.apiTokenInstance);

  if (!idInstance) {
    throw new Error("Введите idInstance");
  }

  if (!apiTokenInstance) {
    throw new Error("Введите ApiTokenInstance");
  }

  const instancePrefix = idInstance.replace(/\D/g, "").slice(0, 4);
  if (instancePrefix.length < 4) {
    throw new Error("idInstance должен содержать минимум 4 цифры");
  }

  return { idInstance, apiTokenInstance, instancePrefix };
}

function buildMethodUrl(idInstance, apiTokenInstance, instancePrefix, method) {
  const apiUrl = `https://${instancePrefix}.api.greenapi.com`;
  return `${apiUrl}/waInstance${idInstance}/${method}/${apiTokenInstance}`;
}

function getFileNameFromUrl(fileUrl) {
  try {
    const parsed = new URL(fileUrl);
    const pathPart = parsed.pathname.split("/").pop();
    const decoded = pathPart ? decodeURIComponent(pathPart).trim() : "";
    return decoded || "file";
  } catch (error) {
    const fromSplit = fileUrl.split("/").pop();
    if (!fromSplit) {
      return "file";
    }

    const cleared = fromSplit.split("?")[0].split("#")[0].trim();
    return cleared || "file";
  }
}

async function requestGreenApi(method, httpMethod, body) {
  const { idInstance, apiTokenInstance, instancePrefix } = validateBaseFields();
  const url = buildMethodUrl(idInstance, apiTokenInstance, instancePrefix, method);

  const options = {
    method: httpMethod,
    headers: {
      "Content-Type": "application/json"
    }
  };

  if (body) {
    options.body = JSON.stringify(body);
  }

  const response = await fetch(url, options);
  const responseText = await response.text();

  let parsedData;
  try {
    parsedData = responseText ? JSON.parse(responseText) : {};
  } catch (error) {
    parsedData = { rawResponse: responseText };
  }

  if (!response.ok) {
    throw {
      message: `Ошибка API: ${response.status} ${response.statusText}`,
      details: parsedData
    };
  }

  return parsedData;
}

async function handleGetSettings() {
  try {
    const data = await requestGreenApi("getSettings", "GET");
    showResponse(data);
  } catch (error) {
    showError(error.message || "Не удалось выполнить getSettings", error.details);
  }
}

async function handleGetStateInstance() {
  try {
    const data = await requestGreenApi("getStateInstance", "GET");
    showResponse(data);
  } catch (error) {
    showError(error.message || "Не удалось выполнить getStateInstance", error.details);
  }
}

async function handleSendMessage() {
  try {
    const chatId = getTrimmedValue(elements.chatIdMessage);
    const message = getTrimmedValue(elements.message);

    if (!chatId) {
      throw new Error("Для sendMessage укажите chatId");
    }

    if (!message) {
      throw new Error("Для sendMessage укажите message");
    }

    const data = await requestGreenApi("sendMessage", "POST", { chatId, message });
    showResponse(data);
  } catch (error) {
    showError(error.message || "Не удалось выполнить sendMessage", error.details);
  }
}

async function handleSendFileByUrl() {
  try {
    const chatId = getTrimmedValue(elements.chatIdFile);
    const fileUrl = getTrimmedValue(elements.fileUrl);

    if (!chatId) {
      throw new Error("Для sendFileByUrl укажите chatId");
    }

    if (!fileUrl) {
      throw new Error("Для sendFileByUrl укажите fileUrl");
    }

    const data = await requestGreenApi("sendFileByUrl", "POST", {
      chatId: chatId,
      urlFile: fileUrl,
      fileName: getFileNameFromUrl(fileUrl),
      caption: "Test file from GREEN-API"
    });

    showResponse(data);
  } catch (error) {
    showError(error.message || "Не удалось выполнить sendFileByUrl", error.details);
  }
}

elements.getSettingsBtn.addEventListener("click", handleGetSettings);
elements.getStateInstanceBtn.addEventListener("click", handleGetStateInstance);
elements.sendMessageBtn.addEventListener("click", handleSendMessage);
elements.sendFileByUrlBtn.addEventListener("click", handleSendFileByUrl);
