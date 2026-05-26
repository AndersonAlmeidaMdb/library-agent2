# Agent for Library Management System



This is an Agent for the library management system.
==> https://github.com/mongodb-developer/library-management-system

 built with the MERN (MongoDB, Express, React, Node.js) stack. 


![Screen shot1](images/libraryAgent0.png)
![Screen shot2](images/libraryAgent1.png)


## Running the project



1. Clone the repository.


1. Install the dependencies in the root level of the project.


   ```

   npm install

   ```



1.  Set your [Atlas URI connection string](https://docs.atlas.mongodb.com/getting-started/), database name and server port in `server/.env`. Make sure you replace the username and password placeholders with your own credentials.



   **/server/.env**

   ```

   PORT="5400"

   DATABASE_URI="mongodb+srv://<username>:<password>@m0.kwqkoewm.mongodb.net"

   DATABASE_NAME="agentdb"


# LLM 
OPENAI_API_KEY=your-openai-api-key-here
OPENAI_MODEL=gpt-4o-mini
OPENAI_TEMPERATURE=0

# Library Management System API (the upstream service this agent wraps)
LIBRARY_API_URL=http://localhost:5000

```



1. Start the **server** application.



   **/server/**

   ```

   npm install && npm start

   ```



1. Open a new terminal window and start the **client** application.



   **/client/**

   ```

   npm install && npm start dev

   ```



3. When both applications are built and running, open your browser.


Use at your own risk; not a supported MongoDB product

