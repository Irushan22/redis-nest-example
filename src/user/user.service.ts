import { Inject, Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { CACHE_MANAGER, Cache } from '@nestjs/cache-manager';
import { User } from './entities/user.entity';
import { resolve } from 'path';
import { CacheService } from 'src/cache/cache.service';

@Injectable()
export class UserService {
  constructor(private cacheService: CacheService) {}

  create(createUserDto: CreateUserDto) {
    return 'This action adds a new user';
  }

  async findAll() {
    const casheData = await this.cacheService.get('students');
    if (casheData) {
      return casheData;
    }
    const stdData = await this.retriveStudents();
    await this.cacheService.set('students', stdData, 30 * 1000);
    return stdData;
  }

  async retriveStudents() {
    return new Promise((resolve) => {
      setTimeout(() => {
        const students = [
          { name: 'kahut', age: 24, gpa: 1.4 },
          { name: 'banru', age: 54, gpa: 3.4 },
          { name: 'isurus', age: 34, gpa: 4 },
          { name: 'irusha', age: 34, gpa: 4 },
        ];
        resolve(students);
      }, 1000);
    });
  }

  findOne(id: number) {
    return `This action returns a #${id} user`;
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    return `This action updates a #${id} user`;
  }

  remove(id: number) {
    return `This action removes a #${id} user`;
  }
}
