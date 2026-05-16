import React, { useState } from "react";

export default function Ifelse() {
    const [age, setAge] = useState(18)
    if (age >= 18) {
        return (
            <>
                <div>
                    <h1>Eligible</h1>
                </div>
            </>
        )
    }
    else {
        return (
            <>
                <div>
                    <h1>Not Eligible</h1>
                </div></>
        )
    }
}