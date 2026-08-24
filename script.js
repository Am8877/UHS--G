/* =====================================================
   STUDENT CLASS / STREAM
===================================================== */

function classChanged() {

    const studentClass =
        document.getElementById("studentClass").value;

    const streamBox =
        document.getElementById("streamBox");

    const stream =
        document.getElementById("studentStream");

    stream.value = "";

    /* 9th और 10th में Stream नहीं */

    if (
        studentClass === "9" ||
        studentClass === "10"
    ) {

        streamBox.style.display = "none";
        stream.required = false;

    }

    /* 11th और 12th में Stream जरूरी */

    else if (
        studentClass === "11" ||
        studentClass === "12"
    ) {

        streamBox.style.display = "block";
        stream.required = true;

    }

    else {

        streamBox.style.display = "none";
        stream.required = false;

    }
}