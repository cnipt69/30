let courses = [
  {
    title: "SMM",
    howLong: 3,
  },
  {
    title: "Dev",
    howLong: 6,
  },
  {
    title: "Graph",
    howLong: 4,
  },
];
let earnings = {
  total: 0,
  max: {},
  min: {},
};

let m = 0;
let w = 0;
let average_age = 0;

let smm = 0;
let dev = 0;
let graph = 0;


let students = [
  {
    gender: "m",
    age: 14,
    payment: 1220000,
    course: {
      title: "SMM",
    },
  },
  {
    gender: "m",
    age: 24,
    payment: 1883000,
    course: {
      title: "Graph",
    },
  },
  {
    gender: "w",
    age: 16,
    payment: 2190000,
    course: {
      title: "Dev",
    },
  },
  {
    gender: "m",
    age: 19,
    payment: 718000,
    course: {
      title: "Graph",
    },
  },
  {
    gender: "w",
    age: 15,
    payment: 2195000,
    course: {
      title: "Dev",
    },
  },
  {
    gender: "m",
    age: 24,
    payment: 460000,
    course: {
      title: "SMM",
    },
  },
  {
    gender: "w",
    age: 14,
    payment: 560000,
    course: {
      title: "SMM",
    },
  },
  {
    gender: "w",
    age: 22,
    payment: 160000,
    course: {
      title: "Dev",
    },
  },

  {
    gender: "m",
    age: 26,
    payment: 883000,
    course: {
      title: "Graph",
    },
  },
  {
    gender: "w",
    age: 26,
    payment: 750000,
    course: {
      title: "Dev",
    },
  },
  {
    gender: "m",
    age: 23,
    payment: 212000,
    course: {
      title: "Graph",
    },
  },
  {
    gender: "w",
    age: 24,
    payment: 883000,
    course: {
      title: "Graph",
    },
  },
  {
    gender: "w",
    age: 27,
    payment: 190000,
    course: {
      title: "Dev",
    },
  },
  {
    gender: "w",
    age: 19,
    payment: 210000,
    course: {
      title: "Graph",
    },
  },
  {
    gender: "w",
    age: 21,
    payment: 770000,
    course: {
      title: "Dev",
    },
  },
  {
    gender: "m",
    age: 18,
    payment: 1200000,
    course: {
      title: "SMM",
    },
  },
  {
    gender: "w",
    age: 51,
    payment: 880000,
    course: {
      title: "SMM",
    },
  },
  {
    gender: "m",
    age: 51,
    payment: 2430000,
    course: {
      title: "Dev",
    },
  },
  {
    gender: "w",
    age: 33,
    payment: 1277000,
    course: {
      title: "Graph",
    },
  },
  {
    gender: "w",
    age: 21,
    payment: 2750000,
    course: {
      title: "Dev",
    },
  },
];

// 1. Сохранить количество девочек и мальчиков внутри переменных m и w*

students.forEach(student => {
  if (student.gender === "m") {
    m++;
  } else if (student.gender === "w") {
    w++;
  }
});

console.log(`${m} мальчиков`);
console.log(`${w} девочек`);

// 2. Сохранить заработок учебного центра в earning.total*

students.forEach(student => {
    earnings.total += student.payment;
});

console.log(`${earnings.total}`);

// 3. Узнать кто больше всех платит за обучение в earning.max*

earnings.max = students[0];

students.forEach(student => {
  if (student.payment > earnings.max.payment) {
    earnings.max = student;
  }
});

console.log(earnings.max);

// 4. Узнать кто меньше всех платит за обучение в earning.min*

earnings.min = students[0];

students.forEach(student => {
      if (student.payment < earnings.min.payment) {
        earnings.min = student;
      }
    });
console.log(earnings.min);

// 5. Посчитать сколько студентов учиться на курсах внутри dev, smm и graph*

students.forEach(student => {
    if (student.course.title === "SMM") {
        smm++;
    } else if (student.course.title === "Dev") {
        dev++;
    } else if (student.course.title === "Graph") {
        graph++;
    }
});

console.log(`На курсе SMM: ${smm} чел`);
console.log(`На курсе Dev: ${dev} чел`);
console.log(`На курсе Graph: ${graph} чел`);


// 6. Посчитать средний возраст студентов в average_age*

let totalAge = 0;

students.forEach(student => {
    totalAge += student.age;
});

average_age = totalAge / students.length;

console.log(`Средний возраст студентов: ${average_age}`);