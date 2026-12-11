
import {
  Injectable,
  ConflictException,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcryptjs';
import { Student } from './entities/student.entity';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(Student)
    private readonly studentRepository: Repository<Student>,
  ) {}

  async register(
    name: string,
    email: string,
    registerNumber: string,
    password: string,
  ) {
    const existingStudent = await this.studentRepository.findOne({
      where: [{ email }, { registerNumber }],
    });

    if (existingStudent) {
      throw new ConflictException(
        'Email or register number already exists',
      );
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const student = this.studentRepository.create({
      name,
      email,
      registerNumber,
      password: hashedPassword,
    });

    const savedStudent = await this.studentRepository.save(student);

    return {
      message: 'Student registered successfully!',
      student: {
        id: savedStudent.id,
        name: savedStudent.name,
        email: savedStudent.email,
        registerNumber: savedStudent.registerNumber,
      },
    };
  }

  async login(email: string, password: string) {
    const student = await this.studentRepository.findOne({
      where: { email },
    });

    if (!student) {
      throw new UnauthorizedException('Invalid email or password');
    }

    const passwordMatch = await bcrypt.compare(
      password,
      student.password,
    );

    if (!passwordMatch) {
      throw new UnauthorizedException('Invalid email or password');
    }

    return {
      message: 'Login successful!',
      student: {
        id: student.id,
        name: student.name,
        email: student.email,
        registerNumber: student.registerNumber,
      },
    };
  }
}
